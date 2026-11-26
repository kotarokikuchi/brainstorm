"""One request to the LLM chosen in the settings: instructions and a text in, a text out. Standard library only."""
import http.client
import json
import urllib.error
import urllib.request
from urllib.parse import quote

TIMEOUT = 300  # seconds: a long document can take minutes to come back
MAX_TOKENS = 16000  # Anthropic asks for a ceiling; enough for a long skill and still inside one plain HTTP answer
MAX_ANSWER = 5_000_000  # bytes read from the provider
# model used when the settings leave it empty; the other providers need one typed in
DEFAULT_MODELS = {"anthropic": "claude-opus-5-5"}
# providers that speak the OpenAI chat format; "custom" brings its own base URL
OPENAI_BASE = {"openai": "https://api.openai.com/v1", "deepseek": "https://api.deepseek.com/v1",
               "openrouter": "https://openrouter.ai/api/v1"}

SKILL_SYSTEM = (
    "You edit a Markdown document called a skill: instructions that an LLM will follow. "
    "The user message brings the current document between <document> tags and a request between <request> tags. "
    "Apply the request and answer with the complete new Markdown document and nothing else: "
    "no preamble, no explanation, no code fence around it. Keep everything the request does not ask to change. "
    "Write in the language of the document unless the request says otherwise. "
    "If the document is empty, write a new one from the request."
)


def skill_message(content, prompt):
    return f"<document>\n{content}\n</document>\n\n<request>\n{prompt}\n</request>"


class LLMError(Exception):
    """code: no-model | network | refused | truncated | provider. detail: text for the person, when there is one."""

    def __init__(self, code, detail=""):
        super().__init__(f"{code}: {detail}" if detail else code)
        self.code, self.detail = code, detail


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # the key never follows a redirect to another host
        return None


_open = urllib.request.build_opener(_NoRedirect).open


def model_of(pid, cfg):
    return cfg.get("model") or DEFAULT_MODELS.get(pid, "")


def build(pid, cfg, system, user):
    """(url, headers, body) of the request, in the format of each provider."""
    model = model_of(pid, cfg)
    if not model:
        raise LLMError("no-model")
    if pid == "anthropic":
        return ("https://api.anthropic.com/v1/messages",
                {"x-api-key": cfg["key"], "anthropic-version": "2026-10-21"},
                {"model": model, "max_tokens": MAX_TOKENS, "system": system, "messages": [{"role": "user", "content": user}]})
    if pid == "gemini":
        return (f"https://generativelanguage.googleapis.com/v1beta/models/{quote(model, safe='')}:generateContent",
                {"x-goog-api-key": cfg["key"]},
                {"systemInstruction": {"parts": [{"text": system}]}, "contents": [{"role": "user", "parts": [{"text": user}]}]})
    base = OPENAI_BASE.get(pid) or cfg.get("baseUrl", "").rstrip("/")
    if not base:
        raise LLMError("provider", "the custom provider has no base URL")
    return (base + "/chat/completions", {"Authorization": f"Bearer {cfg['key']}"},
            {"model": model, "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}]})


def text_of(pid, data):
    """Text of the answer. LLMError when the provider refused, cut the answer short or sent nothing usable."""
    try:
        if pid == "anthropic":
            stop = data.get("stop_reason")
            text = "".join(b.get("text", "") for b in data["content"] if b.get("type") == "text")
            refused, cut = stop == "refusal", stop == "max_tokens"
        elif pid == "gemini":
            if not data.get("candidates") and data.get("promptFeedback", {}).get("blockReason"):
                raise LLMError("refused")
            cand = data["candidates"][0]
            stop = cand.get("finishReason")
            text = "".join(p.get("text", "") for p in cand.get("content", {}).get("parts", []) if not p.get("thought"))
            refused, cut = stop in ("SAFETY", "PROHIBITED_CONTENT", "BLOCKLIST", "RECITATION"), stop == "MAX_TOKENS"
        else:
            choice = data["choices"][0]
            stop, text = choice.get("finish_reason"), choice["message"].get("content") or ""
            refused, cut = stop == "content_filter" or bool(choice["message"].get("refusal")), stop == "length"
        if not isinstance(text, str):
            raise TypeError
    except (KeyError, IndexError, TypeError, AttributeError):
        raise LLMError("provider", "unexpected answer format") from None
    if refused:
        raise LLMError("refused")
    if cut:  # half a document must not replace a whole one
        raise LLMError("truncated")
    if not text.strip():
        raise LLMError("provider", "empty answer")
    return text


def usage_of(pid, data):
    """Tokens the request cost, as {"input", "output"}; None where the provider did not say."""
    def total(src, *names):
        found = [src[n] for n in names if isinstance(src, dict) and isinstance(src.get(n), int) and not isinstance(src[n], bool)]
        return sum(found) if found else None
    data = data if isinstance(data, dict) else {}
    if pid == "anthropic":
        u = data.get("usage")
        return {"input": total(u, "input_tokens", "cache_read_input_tokens", "cache_creation_input_tokens"), "output": total(u, "output_tokens")}
    if pid == "gemini":
        u = data.get("usageMetadata")  # the reasoning is billed as output
        return {"input": total(u, "promptTokenCount"), "output": total(u, "candidatesTokenCount", "thoughtsTokenCount")}
    u = data.get("usage")
    return {"input": total(u, "prompt_tokens"), "output": total(u, "completion_tokens")}


def _error_message(raw):
    try:
        err = json.loads(raw).get("error")
        text = err.get("message") if isinstance(err, dict) else err
    except (ValueError, AttributeError):
        text = None
    return (text if isinstance(text, str) and text else raw.decode(errors="replace")).strip()[:300]


def complete(pid, cfg, system, user, opener=_open):
    """Sends one request and returns (text of the answer, tokens it cost)."""
    url, headers, body = build(pid, cfg, system, user)
    req = urllib.request.Request(url, json.dumps(body).encode(), method="POST",
                                 headers={"Content-Type": "application/json", "User-Agent": "brainstorm", **headers})
    try:
        with opener(req, timeout=TIMEOUT) as r:
            data = json.loads(r.read(MAX_ANSWER))
    except urllib.error.HTTPError as e:
        with e:
            raise LLMError("provider", f"HTTP {e.code}: {_error_message(e.read(20_000))}") from None
    except (urllib.error.URLError, OSError, http.client.HTTPException) as e:  # OSError covers timeouts and resets
        raise LLMError("network", str(getattr(e, "reason", e))[:200]) from None
    except ValueError:
        raise LLMError("provider", "the answer is not JSON") from None
    return text_of(pid, data), usage_of(pid, data)


def unfence(text):
    """Removes a code fence that wraps the whole answer (models add one despite the instructions)."""
    lines = text.strip().split("\n")
    first, fences = lines[0].strip().lower(), sum(l.startswith("```") for l in lines)
    wrapped = len(lines) > 2 and lines[-1].strip() == "```" and (first in ("```markdown", "```md") or (first == "```" and fences == 2))
    return "\n".join(lines[1:-1]).strip("\n") + "\n" if wrapped else text
