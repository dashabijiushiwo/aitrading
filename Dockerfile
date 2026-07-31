# ============================================================
# AITRADING — single-image deploy (FastAPI backend + built React frontend)
# Stage 1 builds the frontend; Stage 2 runs uvicorn, which serves
# the compiled dist/ at "/" via the production mount in main.py.
# ============================================================

# ---------- Stage 1: build the React frontend ----------
FROM node:20-slim AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# ---------- Stage 2: backend runtime ----------
FROM python:3.11-slim AS backend

# akshare / yfinance pull in packages that may need a compiler or xml libs
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        build-essential curl \
        libxml2-dev libxslt-dev \
    && rm -rf /var/lib/apt/lists/*

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /app/backend
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# App source (secrets in .env / secrets.json are excluded via .dockerignore)
COPY backend/ ./backend/

# Compiled frontend from stage 1 — mapped to the path main.py expects
# (PROJECT_ROOT/frontend/dist = /app/frontend/dist)
COPY --from=frontend /app/frontend/dist /app/frontend/dist

WORKDIR /app/backend
EXPOSE 8765
# Render injects $PORT; fall back to 8765 for local `docker run`.
CMD ["sh", "-c", "python -m uvicorn argus.main:app --host 0.0.0.0 --port ${PORT:-8765}"]
