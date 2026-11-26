import io
import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import llm
from app import Handler, make_server

Handler.log_message = lambda *a: None  # silence the request log in tests


class FormatTest(unittest.TestCase):
    """Request and answer in the format of each provider, without any network."""

    def test_anthropic_request(self):
        url, headers, body = llm.build("anthropic", {"key": "sk-ant-x"}, "SYS", "USER")
        self.assertEqual(url, "https://api.anthropic.com/v1/messages")
        self.assertEqual(headers, {"x-api-key": "sk-ant-x", "anthropic-version": "2026-10-21"})
        self.assertEqual(body, {"model": "claude-opus-5-5", "max_tokens": 16000, "system": "SYS",
                                "messages": [{"role": "user", "content": "USER"}]})
        self.assertEqual(llm.build("anthropic", {"key": "k", "model": "claude-haiku-5-5"}, "S", "U")[2]["model"], "claude-haiku-5-5")

    def test_openai_compatible_requests(self):
        for pid, base in (("openai", "https://api.openai.com/v1"), ("deepseek", "https://api.deepseek.com/v1"),
                          ("openrouter", "https://openrouter.ai/api/v1")):
            url, headers, body = llm.build(pid, {"key": "K", "model": "m1"}, "SYS", "USER")
            self.assertEqual((url, headers), (base + "/chat/completions", {"Authorization": "Bearer K"}), pid)
            self.assertEqual(body, {"model": "m1", "messages": [{"role": "system", "content": "SYS"}, {"role": "user", "content": "USER"}]})
        self.assertEqual(llm.build("custom", {"key": "K", "model": "m", "baseUrl": "http://localhost:11434/v1/"}, "S", "U")[0],
                         "http://localhost:11434/v1/chat/completions")

    def test_gemini_request(self):
        url, headers, body = llm.build("gemini", {"key": "G", "model": "gemini/x y"}, "SYS", "USER")
        self.assertEqual(url, "https://generativelanguage.googleapis.com/v1beta/models/gemini%2Fx%20y:generateContent")
        self.assertEqual(headers, {"x-goog-api-key": "G"})
        self.assertEqual(body, {"systemInstruction": {"parts": [{"text": "SYS"}]}, "contents": [{"role": "user", "parts": [{"text": "USER"}]}]})

    def test_a_model_is_required_except_for_anthropic(self):
        for pid in ("openai", "gemini", "deepseek", "openrouter", "custom"):
            with self.assertRaises(llm.LLMError) as e:
                llm.build(pid, {"key": "k", "baseUrl": "http://x/v1"}, "S", "U")
            self.assertEqual(e.exception.code, "no-model", pid)
        with self.assertRaises(llm.LLMError) as e:
            llm.build("custom", {"key": "k", "model": "m"}, "S", "U")
        self.assertEqual(e.exception.code, "provider")

    def test_answers(self):
        self.assertEqual(llm.text_of("anthropic", {"stop_reason": "end_turn", "content": [
            {"type": "thinking", "thinking": ""}, {"type": "text", "text": "# A"}, {"type": "text", "text": "\nb"}]}), "# A\nb")
        self.assertEqual(llm.text_of("openai", {"choices": [{"finish_reason": "stop", "message": {"content": "# B"}}]}), "# B")
        self.assertEqual(llm.text_of("gemini", {"candidates": [{"finishReason": "STOP", "content": {"parts": [
            {"text": "thinking", "thought": True}, {"text": "# C"}]}}]}), "# C")

    def test_refused_truncated_and_broken_answers(self):
        cases = [
            ("anthropic", {"stop_reason": "refusal", "content": []}, "refused"),
            ("anthropic", {"stop_reason": "max_tokens", "content": [{"type": "text", "text": "half"}]}, "truncated"),
            ("anthropic", {"stop_reason": "end_turn", "content": [{"type": "text", "text": "  "}]}, "provider"),
            ("anthropic", {"oops": 1}, "provider"),
            ("openai", {"choices": [{"finish_reason": "length", "message": {"content": "half"}}]}, "truncated"),
            ("openai", {"choices": [{"finish_reason": "content_filter", "message": {"content": ""}}]}, "refused"),
            ("openai", {"choices": [{"finish_reason": "stop", "message": {"content": None, "refusal": "no"}}]}, "refused"),
            ("openai", {"choices": []}, "provider"),
            ("custom", {"choices": [{"finish_reason": "stop", "message": {"content": [{"type": "text"}]}}]}, "provider"),
            ("gemini", {"promptFeedback": {"blockReason": "SAFETY"}}, "refused"),
            ("gemini", {"candidates": [{"finishReason": "MAX_TOKENS", "content": {"parts": [{"text": "half"}]}}]}, "truncated"),
            ("gemini", {"candidates": [{"finishReason": "SAFETY"}]}, "refused"),
            ("gemini", [], "provider"),
        ]
        for pid, data, code in cases:
            with self.assertRaises(llm.LLMError) as e:
                llm.text_of(pid, data)
            self.assertEqual(e.exception.code, code, (pid, data))

    def test_complete_maps_transport_errors(self):
        def http_error(req, timeout):
            raise urllib.error.HTTPError(req.full_url, 401, "Unauthorized", {}, io.BytesIO(b'{"error": {"message": "invalid x-api-key"}}'))

        def down(req, timeout):
            raise urllib.error.URLError("connection refused")

        def slow(req, timeout):
            raise TimeoutError("timed out")

        for opener, code, detail in ((http_error, "provider", "HTTP 401: invalid x-api-key"), (down, "network", "connection refused"),
                                     (slow, "network", "timed out")):
            with self.assertRaises(llm.LLMError) as e:
                llm.complete("anthropic", {"key": "k"}, "S", "U", opener)
            self.assertEqual((e.exception.code, e.exception.detail), (code, detail))

    def test_usage(self):
        self.assertEqual(llm.usage_of("anthropic", {"usage": {"input_tokens": 10, "cache_read_input_tokens": 5, "output_tokens": 7}}), {"input": 15, "output": 7})
        self.assertEqual(llm.usage_of("openai", {"usage": {"prompt_tokens": 3, "completion_tokens": 4, "total_tokens": 7}}), {"input": 3, "output": 4})
        self.assertEqual(llm.usage_of("gemini", {"usageMetadata": {"promptTokenCount": 8, "candidatesTokenCount": 2, "thoughtsTokenCount": 9}}), {"input": 8, "output": 11})
        for pid, data in (("custom", {}), ("openai", {"usage": None}), ("anthropic", {"usage": {"input_tokens": "9", "output_tokens": True}}), ("gemini", [])):
            self.assertEqual(llm.usage_of(pid, data), {"input": None, "output": None}, (pid, data))

    def test_unfence(self):
        self.assertEqual(llm.unfence("```markdown\n# T\n\n```py\nx\n```\n```"), "# T\n\n```py\nx\n```\n")
        self.assertEqual(llm.unfence("```\n# T\ntext\n```\n"), "# T\ntext\n")
        self.assertEqual(llm.unfence("# T\n\n```py\nx\n```"), "# T\n\n```py\nx\n```", "a document that ends in a code block is left alone")
        self.assertEqual(llm.unfence("```py\na\n```\ntext\n```py\nb\n```"), "```py\na\n```\ntext\n```py\nb\n```", "two code blocks are not a wrapper")
        self.assertEqual(llm.unfence("plain"), "plain")

    def test_the_message_carries_the_whole_document_and_the_request(self):
        self.assertEqual(llm.skill_message("# Doc\nbody", "shorten it"),
                         "<document>\n# Doc\nbody\n</document>\n\n<request>\nshorten it\n</request>")


class FakeProvider(BaseHTTPRequestHandler):
    """OpenAI-compatible provider: records what it received and answers what the test set."""
    log_message = lambda *a: None

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        self.server.seen.append((self.path, self.headers.get("Authorization"), body))
        status, answer = self.server.answer
        data = json.dumps(answer).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


class EndpointTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.server = make_server(Path(self.tmp.name), 0)
        self.fake = ThreadingHTTPServer(("127.0.0.1", 0), FakeProvider)
        self.fake.seen, self.fake.answer = [], (200, {"choices": [{"finish_reason": "stop", "message": {"content": "# New\n"}}],
                                                      "usage": {"prompt_tokens": 120, "completion_tokens": 30}})
        for s in (self.server, self.fake):
            threading.Thread(target=s.serve_forever, daemon=True).start()
        self.base = f"http://127.0.0.1:{self.server.server_address[1]}"
        self.fake_url = f"http://127.0.0.1:{self.fake.server_address[1]}/v1"

    def tearDown(self):
        for s in (self.server, self.fake):
            s.shutdown()
            s.server_close()
        self.tmp.cleanup()

    def req(self, method, path, body=None):
        r = urllib.request.Request(self.base + path, data=None if body is None else json.dumps(body).encode(), method=method)
        try:
            with urllib.request.urlopen(r) as resp:
                return resp.status, json.loads(resp.read())
        except urllib.error.HTTPError as e:
            with e:
                return e.code, json.loads(e.read())

    def configure(self, **extra):
        cfg = {"key": "sk-fake-secret-1234", "model": "fake-model", "baseUrl": self.fake_url, **extra}
        self.assertEqual(self.req("PUT", "/api/settings/llm/custom", cfg)[0], 200)
        self.assertEqual(self.req("PUT", "/api/settings/llm/custom", {"default": True})[0], 200)

    def test_without_a_default_llm(self):
        self.assertEqual(self.req("GET", "/api/llm"), (200, {"provider": None, "model": ""}))
        self.assertEqual(self.req("POST", "/api/llm", {"prompt": "x", "content": ""}), (409, {"error": "not-configured", "detail": ""}))
        self.assertEqual(self.fake.seen, [])

    def test_asks_the_default_llm_with_the_document_and_the_request(self):
        self.configure()
        self.assertEqual(self.req("GET", "/api/llm"), (200, {"provider": "custom", "model": "fake-model"}))
        status, body = self.req("POST", "/api/llm", {"prompt": "make it shorter", "content": "# Old\n\nlong text"})
        self.assertEqual((status, body), (200, {"text": "# New\n", "provider": "custom", "model": "fake-model", "usage": {"input": 120, "output": 30}}))
        (path, auth, sent), = self.fake.seen
        self.assertEqual((path, auth, sent["model"]), ("/v1/chat/completions", "Bearer sk-fake-secret-1234", "fake-model"))
        self.assertEqual(sent["messages"][0], {"role": "system", "content": llm.SKILL_SYSTEM})
        self.assertEqual(sent["messages"][1], {"role": "user", "content": llm.skill_message("# Old\n\nlong text", "make it shorter")})

    def test_a_wrapping_fence_is_removed(self):
        self.configure()
        self.fake.answer = (200, {"choices": [{"finish_reason": "stop", "message": {"content": "```markdown\n# New\n```"}}]})
        self.assertEqual(self.req("POST", "/api/llm", {"prompt": "x", "content": ""})[1], {
            "text": "# New\n", "provider": "custom", "model": "fake-model", "usage": {"input": None, "output": None}}, "a provider that reports no usage")

    def test_errors_never_carry_the_key(self):
        self.configure()
        self.fake.answer = (401, {"error": {"message": "bad key"}})
        self.assertEqual(self.req("POST", "/api/llm", {"prompt": "x", "content": "c"}), (502, {"error": "provider", "detail": "HTTP 401: bad key"}))
        self.fake.answer = (200, {"choices": [{"finish_reason": "length", "message": {"content": "half"}}]})
        self.assertEqual(self.req("POST", "/api/llm", {"prompt": "x", "content": "c"}), (502, {"error": "truncated", "detail": ""}))
        self.configure(model="")
        self.assertEqual(self.req("POST", "/api/llm", {"prompt": "x", "content": "c"}), (409, {"error": "no-model", "detail": ""}))
        self.configure(baseUrl="http://127.0.0.1:9/v1")  # nothing listens there
        status, body = self.req("POST", "/api/llm", {"prompt": "x", "content": "c"})
        self.assertEqual((status, body["error"]), (504, "network"))
        self.assertNotIn("sk-fake", json.dumps(body))

    def test_invalid_requests(self):
        self.configure()
        for body in ({}, [], {"prompt": "", "content": ""}, {"prompt": "   ", "content": ""}, {"prompt": "x"}, {"prompt": 1, "content": ""},
                     {"prompt": "x", "content": None}, {"prompt": "x" * 20_001, "content": ""}, {"prompt": "x", "content": "c" * 1_000_001}):
            self.assertEqual(self.req("POST", "/api/llm", body)[0], 400, str(body)[:60])
        self.assertEqual(self.req("PUT", "/api/llm", {"prompt": "x", "content": ""})[0], 404)
        self.assertEqual(self.fake.seen, [])


if __name__ == "__main__":
    unittest.main()
