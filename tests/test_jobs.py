import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from fastapi.testclient import TestClient
from worksphere_analytics.main import app

client = TestClient(app)

def test_enqueue_job_success():
    r = client.post("/jobs/enqueue", json={"type": "notification", "payload": {}, "idempotency_key": "key-1"})
    assert r.status_code == 200
    assert r.json()["job"]["status"] in ["completed", "retrying"]

def test_idempotency_no_duplicate():
    r1 = client.post("/jobs/enqueue", json={"type": "reminder", "payload": {}, "idempotency_key": "key-dup-1"})
    r2 = client.post("/jobs/enqueue", json={"type": "reminder", "payload": {}, "idempotency_key": "key-dup-1"})
    assert r1.json()["job"]["job_id"] == r2.json()["job"]["job_id"]
    assert r2.json()["created_new"] == False

def test_agent_workflow_success():
    r = client.post("/agent/run", json={"workflow_id": "wf-test-1", "task": "Create task for homepage", "payload": {}})
    assert r.status_code == 200
    assert r.json()["workflow"]["state"] == "done"