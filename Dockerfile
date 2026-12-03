# Brainstorm: only Python's standard library, no dependencies to install
# pinned by digest: the image only changes when this line does (Dependabot proposes the update)
FROM python:3.15-slim@sha256:08a4c22c92b79ec821a7ad49768480039ee5b7accac3955228e75366e30abc8e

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
