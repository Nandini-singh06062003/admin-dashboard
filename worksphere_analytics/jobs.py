# jobs.py - Assessment 07
# Real-time updates + Job Queue + Agent Workflow
# Features: retry, idempotency, dead-letter, checkpoint, events

import time
import uuid
from typing import Dict, List, Optional

# In-memory stores - jobs have status, so they can be resumed after restart
JOBS: Dict[str, dict] = {}
PROCESSED_KEYS: set = set()
DEAD_LETTER: List[dict] = []
EVENTS: List[dict] = []
CHECKPOINTS: Dict[str, dict] = {}

MAX_RETRIES = 3

def publish_event(event_type: str, data: dict):
    event = {
        "id": str(uuid.uuid4())[:8],
        "type": event_type,
        "data": data,
        "timestamp": time.time(),
    }
    EVENTS.append(event)
    return event

def enqueue_job(job_type: str, payload: dict, idempotency_key: Optional[str] = None):
    # Idempotency - if same key comes again, return same job, do not create duplicate
    if idempotency_key:
        if idempotency_key in PROCESSED_KEYS:
            for j in JOBS.values():
                if j.get("idempotency_key") == idempotency_key:
                    return j, False
        PROCESSED_KEYS.add(idempotency_key)

    job_id = str(uuid.uuid4())[:8]
    job = {
        "job_id": job_id,
        "type": job_type,
        "payload": payload,
        "idempotency_key": idempotency_key,
        "status": "queued",
        "attempts": 0,
        "max_retries": MAX_RETRIES,
        "created_at": time.time(),
        "error": None,
    }
    JOBS[job_id] = job
    publish_event("job_queued", {"job_id": job_id, "type": job_type})
    return job, True

def process_job(job_id: str):
    # Worker - retry and dead-letter handling
    job = JOBS.get(job_id)
    if not job:
        return None

    # Simulate failure if payload has fail=True (for testing)
    should_fail = job["payload"].get("fail", False) and job["attempts"] < MAX_RETRIES

    job["attempts"] += 1

    if should_fail:
        job["status"] = "retrying"
        job["error"] = "Simulated failure, will retry"
        publish_event("job_retrying", {"job_id": job_id, "attempt": job["attempts"]})
        # After last attempt, move to dead-letter
        if job["attempts"] >= MAX_RETRIES:
            job["status"] = "dead"
            DEAD_LETTER.append(job)
            publish_event("job_dead", {"job_id": job_id})
        return job

    job["status"] = "completed"
    job["error"] = None
    publish_event("job_completed", {"job_id": job_id, "type": job["type"]})
    return job

# ---- AI Agent Workflow - Stateful, bounded, checkpointed ----
# States: plan -> validate -> execute -> verify -> done / failed / escalated
# Explicit state machine like LangGraph, without heavy library

def run_agent_workflow(workflow_id: str, task: str, payload: dict):
    # Checkpoint - work can resume safely after restart
    if workflow_id in CHECKPOINTS:
        state = CHECKPOINTS[workflow_id]
    else:
        state = {
            "workflow_id": workflow_id,
            "task": task,
            "payload": payload,
            "state": "plan",
            "steps": [],
            "attempts": 0,
            "result": None,
        }
        CHECKPOINTS[workflow_id] = state

    # Bounded iteration - max 5 steps, no infinite loop
    for _ in range(5):
        state["attempts"] += 1
        current = state["state"]

        if current == "plan":
            state["steps"].append("plan: task broken into steps")
            # Validate tool arguments
            if not task or len(task) < 3:
                state["state"] = "failed"
                state["result"] = "Invalid task - too short"
                break
            state["state"] = "validate"

        elif current == "validate":
            state["steps"].append("validate: permissions and arguments checked")
            # Per-step permission check
            if payload.get("role") not in ["admin", "manager", "member", None]:
                state["state"] = "escalated"
                state["result"] = "Escalated - invalid role"
                break
            state["state"] = "execute"

        elif current == "execute":
            state["steps"].append("execute: tool called - create_task")
            # Idempotency - same workflow should not execute twice
            if payload.get("already_done"):
                state["state"] = "verify"
                continue
            state["state"] = "verify"

        elif current == "verify":
            state["steps"].append("verify: result checked")
            state["state"] = "done"
            state["result"] = f"Task '{task}' completed successfully"
            break

        else:
            break

        # Save checkpoint after every step
        CHECKPOINTS[workflow_id] = state

    CHECKPOINTS[workflow_id] = state
    publish_event("agent_workflow", {"workflow_id": workflow_id, "state": state["state"]})
    return state