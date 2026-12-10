# Stage 1 - Build
FROM python:3.11-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# Stage 2 - Final (small + secure)
FROM python:3.11-slim
WORKDIR /app
COPY --from=builder /install /usr/local
COPY worksphere_analytics/ ./worksphere_analytics/
COPY requirements.txt .

# Non-root user
RUN useradd -m appuser && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"

CMD ["python", "-m", "uvicorn", "worksphere_analytics.main:app", "--host", "0.0.0.0", "--port", "8000"]