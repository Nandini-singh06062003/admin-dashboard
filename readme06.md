# WorkSphere Analytics - Assessment 06

WorkSphere Analytics is a FastAPI service that gives project health, workload, cycle-time and delivery forecast for teams.

## Features
- GET /health - Service health check
- GET /ready - Readiness check
- GET /analytics/project-health - Project health score, progress, overdue tasks
- GET /analytics/workload - Workload per assignee
- GET /analytics/cycle-time - Average cycle time
- GET /analytics/delivery-forecast - Delivery forecast (on-track / at-risk)
- POST /analytics/ai-insights - AI Extension: rule-based insights for overdue tasks and slow progress

## Project Structure
worksphere_project/
src/
worksphere_analytics/
__init__.py
main.py
tests/
test_main.py
README.md
pyproject.toml

## How to Run
pip install fastapi uvicorn httpx pytest
python -m uvicorn worksphere_analytics.main:app --reload

Open Swagger Docs: http://127.0.0.1:8000/docs

## How to Test
python -m pytest tests/test_main.py -v
Result: 3 passed

## Example API Calls
GET /health
GET /analytics/project-health?project_id=proj_1
POST /analytics/ai-insights with project_id, progress, overdue_tasks

## Design Notes
- FastAPI + Pydantic for validation
- Rule-based forecast: progress >= 0.5 = on-track, else at-risk
- AI Insights: checks overdue tasks and slow progress, gives simple actionable insight
- Tests use FastAPI TestClient
- Follows src-layout for clean packaging

## AI and Agentic Engineering Extension - AI Insights
Objective: Build AI insights for project health.

What we implemented:
- Checks overdue tasks and slow progress
- Gives simple actionable insight like: Focus on overdue tasks, Reassign workload, Project is at-risk
- Rule-based, no external API needed
- Can be disabled without breaking main analytics endpoints

## Benchmark
- 3 tests passed in ~0.98s
- /health returns 200 OK
- /docs loads correctly

## Conclusion
In Assessment 06, we built a FastAPI analytics service with health, workload, cycle-time and delivery forecast. Tests pass and AI Insights extension gives useful project insights. This fulfills all requirements of Assessment 06.

Status: Assessment 06 - COMPLETED