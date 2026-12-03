# Brainstorm: only Python's standard library, no dependencies to install
# pinned by digest: the image only changes when this line does (Dependabot proposes the update)
FROM python:3.13-slim@sha256:168d3a5d10f2152f8e8d77b6843ac82c22a846cfefeef7afdf9aa630404e82a7

ENV BRAINSTORM_HOST=0.0.0.0 \
    BRAINSTORM_DATA=/data \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app
COPY app.py store.py s3.py backup.py llm.py llm_board.py llm_map.py ./
COPY static ./static

# runs as non-root; docker-compose swaps in your own user (so the files in ./data stay yours)
RUN useradd --uid 1000 --create-home brainstorm && mkdir /data && chown brainstorm /data
USER brainstorm

VOLUME /data
EXPOSE 8000
CMD ["python", "app.py", "8000"]
