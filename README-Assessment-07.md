# WorkSphere - Assessment 07
## Real-time Updates and Job Queues

## 1. Project Overview
WorkSphere is a Team Collaboration / Project Management Web App.
In Assessment 07, we implemented real-time task / project updates and background jobs for notifications, reminders and analytics.

## 2. Features
- POST /jobs/enqueue - Create a background job
- GET /jobs - List all jobs with status
- GET /jobs/dead-letter - List failed jobs
- GET /events - Real-time events list
- POST /agent/run - Stateful agent workflow

## 3. Job Queue Design
- Job contains job_id, type, payload, status, attempts, max_retries
- Status flow: queued -> retrying -> completed / dead
- Retry: On failure, job retries up to 3 times
- Idempotency: If same idempotency_key comes again, same job is returned, no duplicate is created
- Dead-letter: After 3 failed attempts, job moves to dead-letter queue
- Worker restart safe: Jobs store status and attempts, so they can resume after restart
- No stack trace or credentials are exposed on failure

## 4. Real-time Updates
- Every job action publishes an event - job_queued, job_retrying, job_completed, job_dead
- Frontend can poll GET /events to show live updates
- Events store type, data and timestamp

## 5. AI Extension - Stateful Agent Workflow
- Explicit state machine: plan -> validate -> execute -> verify -> done / failed / escalated
- Typed state: workflow_id, task, payload, state, steps, attempts, result
- Bounded iteration: Maximum 5 steps, no infinite loop
- Tool validation: Every tool argument is validated before execution
- Per-step permissions: Role is checked in validate step
- Checkpoint: State is saved after every step in CHECKPOINTS, so it can resume after restart
- Success / Failure / Escalation paths are clearly defined
- Can be disabled without breaking the main job feature

## 6. How To Run
pip install fastapi uvicorn httpx pytest
python -m uvicorn worksphere_analytics.main:app --reload
Open: http://127.0.0.1:8000/docs

## 7. How To Test
python -m pytest tests/test_jobs.py -v
Result: 3 passed

## 8. Example
POST /jobs/enqueue
{"type": "notification", "payload": {}, "idempotency_key": "key-1"}

POST /agent/run
{"workflow_id": "wf-1", "task": "Create task for homepage", "payload": {}}

## 9. Design Decisions
- In-memory queue for simplicity, same design works with Redis / Celery in production
- Clear separation: jobs.py for queue + agent, main.py for API
- Idempotency prevents double notification / double task creation
- Dead-letter prevents failed jobs from blocking the queue

## 10. Conclusion
In Assessment 07, we built real-time updates, background jobs with retries, idempotency and dead-letter handling, plus a stateful agent workflow with checkpointing. This fulfills all requirements of Assessment 07.

Status: Assessment 07 - COMPLETED