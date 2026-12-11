from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import date

app = FastAPI(title="Worksphere Analytics")

API_TOKEN = "test-token-123"

# --- Models ---
class Task(BaseModel):
    id: str
    status: str  # todo, doing, done
    assignee: str
    cycle_days: float
    due_date: Optional[date] = None

class AnalyticsRequest(BaseModel):
    project: str
    tasks: List[Task]

# --- Auth check ---
def check_auth(authorization: Optional[str] = Header(None)):
    if authorization != f"Bearer {API_TOKEN}":
        raise HTTPException(status_code=401, detail="Unauthorized")

# --- Endpoints ---

@app.get("/ready")
def ready():
    return {"status": "ready"}

@app.post("/analytics/project-health")
def project_health(req: AnalyticsRequest, authorization: Optional[str] = Header(None)):
    check_auth(authorization)
    total = len(req.tasks)
    if total == 0:
        raise HTTPException(status_code=400, detail="No tasks provided")
    done = sum(1 for t in req.tasks if t.status == "done")
    health_pct = round((done / total) * 100, 2)
    return {"project": req.project, "total_tasks": total, "done": done, "health_percent": health_pct}

@app.post("/analytics/workload")
def workload(req: AnalyticsRequest, authorization: Optional[str] = Header(None)):
    check_auth(authorization)
    counts = {}
    for t in req.tasks:
        counts[t.assignee] = counts.get(t.assignee, 0) + 1
    return {"project": req.project, "workload": counts}

@app.post("/analytics/cycle-time")
def cycle_time(req: AnalyticsRequest, authorization: Optional[str] = Header(None)):
    check_auth(authorization)
    if not req.tasks:
        raise HTTPException(status_code=400, detail="No tasks provided")
    avg = round(sum(t.cycle_days for t in req.tasks) / len(req.tasks), 2)
    return {"project": req.project, "avg_cycle_days": avg}

@app.post("/analytics/delivery-forecast")
def delivery_forecast(payload: AnalyticsRequest, authorization: Optional[str] = Header(None)):
    check_auth(authorization)
    total = len(payload.tasks)
    done = sum(1 for t in payload.tasks if t.status == "done")
    remaining = total - done
    if total == 0:
        return {"forecast": "no-data", "remaining_tasks": 0}
    progress = done / total
    forecast = "on-track" if progress >= 0.5 else "at-risk"
    return {"forecast": forecast, "progress": round(progress, 2), "remaining_tasks": remaining}

@app.post("/analytics/delivery")
def delivery_alias(payload: AnalyticsRequest, authorization: Optional[str] = Header(None)):
    return delivery_forecast(payload, authorization)

@app.post("/analytics/ai-insights")
def ai_insights(payload: AnalyticsRequest, authorization: Optional[str] = Header(None)):
    check_auth(authorization)
    total = len(payload.tasks)
    done = sum(1 for t in payload.tasks if t.status == "done")
    overdue = sum(1 for t in payload.tasks if t.status != "done" and t.due_date and t.due_date < date.today())
    if overdue > 0:
        insight = f"AI Insight: {overdue} tasks overdue hai, inhe pehle complete karo."
    elif total > 0 and done / total < 0.5:
        insight = "AI Insight: Progress slow hai, workload redistribute karo."
    else:
        insight = "AI Insight: Project on-track hai, great work!"
    return {"insight": insight, "overdue": overdue, "total": total}

# ---- Assessment 07 - Jobs + Real-time + Agent Workflow ----
from worksphere_analytics.jobs import (
    enqueue_job, process_job, JOBS, DEAD_LETTER, EVENTS, CHECKPOINTS, run_agent_workflow, publish_event
)

class JobRequest(BaseModel):
    type: str = "notification"
    payload: dict = {}
    idempotency_key: Optional[str] = None

class AgentRequest(BaseModel):
    workflow_id: str = "wf_1"
    task: str = "Create task for homepage"
    payload: dict = {}

@app.post("/jobs/enqueue")
def enqueue(job: JobRequest):
    new_job, created = enqueue_job(job.type, job.payload, job.idempotency_key)
    process_job(new_job["job_id"])
    return {"job": new_job, "created_new": created, "message": "Job enqueued and processed"}

@app.get("/jobs")
def list_jobs():
    return {"jobs": list(JOBS.values())}

@app.get("/jobs/dead-letter")
def dead_letter():
    return {"dead_letter": DEAD_LETTER, "count": len(DEAD_LETTER)}

@app.get("/events")
def get_events():
    return {"events": EVENTS[-20:], "count": len(EVENTS)}

@app.post("/agent/run")
def agent_run(req: AgentRequest):
    result = run_agent_workflow(req.workflow_id, req.task, req.payload)
    return {"workflow": result}

# ---- Assessment 08 - Integrations + MCP ----
from worksphere_analytics.integrations import upload_file, send_email, create_subscription, handle_webhook, FILES, EMAILS, SUBSCRIPTIONS, WEBHOOK_EVENTS, WEBHOOK_SECRET
from worksphere_analytics.mcp_tools import TOOLS, call_tool, AUDIT
import hashlib, hmac

@app.post("/integrations/email")
def api_email(data: dict):
    return send_email(data["to"], data["subject"], data["body"])

@app.post("/integrations/upload")
def api_upload(data: dict):
    return upload_file(data["filename"], data["content"])

@app.post("/integrations/subscription")
def api_sub(data: dict):
    return create_subscription(data["user_id"], data["plan"])

@app.post("/webhooks/payment")
def api_webhook(data: dict):
    return handle_webhook(data["event_id"], data["payload"], data["signature"])

@app.get("/integrations/list")
def api_list():
    return {"files": list(FILES.values()), "emails": EMAILS, "subs": list(SUBSCRIPTIONS.values()), "webhooks": WEBHOOK_EVENTS}

@app.get("/mcp/tools")
def mcp_list():
    return {"tools": TOOLS}

@app.post("/mcp/call")
def mcp_call(data: dict):
    return call_tool(data["name"], data.get("args", {}), data.get("approved", False), data.get("idempotency_key", ""))

@app.get("/mcp/audit")
def mcp_audit():
    return {"audit": AUDIT}

# ---- Health ----
from worksphere_analytics.config import get_config, validate_config

@app.get("/health")
def health():
    cfg = get_config()
    validate_config(cfg)
    return {"status": "ok", "ai_enabled": cfg["ai_enabled"], "ai_provider": cfg["ai_provider"]}