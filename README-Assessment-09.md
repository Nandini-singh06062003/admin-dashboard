# WorkSphere - Assessment 09
## Docker and Environments

## 1. Project Overview
WorkSphere is a Team Collaboration / Project Management Web App.
In Assessment 09, we containerized the app with Docker and set up environments for dev, staging and production.

## 2. Docker Setup
- Dockerfile - Multi-stage build for Python service
- docker-compose.yml - Frontend, Node API, Python service, Postgres, Redis, Worker
- .dockerignore - Excludes .git, .env, __pycache__
- .env.example - Template for environment variables

## 3. Dockerfile - Multi-stage Build
- Stage 1 Builder: Installs dependencies
- Stage 2 Final: Only runtime code, small image size
- Non-root user: appuser, not root, for security
- HEALTHCHECK: Checks /health endpoint every 30s
- Resource limits: 0.5 CPU, 512M memory for Python service

## 4. Docker Compose Services
- frontend (nginx) - Port 3000, public network
- python-service - Port 8000, internal + public network
- worker - Background worker, internal network only
- postgres - Port internal only, volume postgres_data for persistence
- redis - Port internal only, volume redis_data for persistence
- Networks: internal (private) and public
- Healthchecks: Postgres uses pg_isready, Redis uses redis-cli ping
- Depends_on: Python service waits for Postgres and Redis healthy

## 5. Environment Management
- config.py reads from environment variables
- DATABASE_URL, REDIS_URL, AI_PROVIDER, AI_MODEL, AI_ENABLED
- No secrets in code, only in .env file
- .env.example shows required variables
- Dev uses mock AI, Prod can use openai
- Config validation: validate_config() checks DATABASE_URL exists
- AI can be disabled with AI_ENABLED=false without breaking app

## 6. Persistent Volumes
- postgres_data - Database data survives container restart
- redis_data - Cache / queue data survives restart

## 7. How To Run
docker compose up --build
Frontend: http://localhost:3000
API: http://localhost:8000/docs
Health: http://localhost:8000/health

Without Docker:
pip install fastapi uvicorn pytest
python -m uvicorn worksphere_analytics.main:app --reload

## 8. How To Test
python -m pytest tests/test_docker_config.py -v
Result: 3 passed

## 9. Design Decisions
- Multi-stage build reduces image size and attack surface
- Internal network hides Postgres and Redis from public
- Non-root user prevents container escape
- Healthchecks ensure services start in correct order
- Env-based config allows same image for dev, staging, prod

## 10. Conclusion
In Assessment 09, we built production-ready Docker setup with multi-stage build, healthchecks, non-root user, persistent volumes, internal networks and environment-based config. This fulfills all requirements of Assessment 09.

Status: Assessment 09 - COMPLETED