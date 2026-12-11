import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from fastapi.testclient import TestClient
from worksphere_analytics.main import app

client = TestClient(app)
HEADERS = {"Authorization": "Bearer test-token-123"}

def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_ready():
    r = client.get("/ready")
    assert r.status_code == 200

def test_delivery_forecast():
    payload = {
        "project": "Test",
        "tasks": [
            {"id": "1", "status": "done", "assignee": "A", "cycle_days": 2},
            {"id": "2", "status": "todo", "assignee": "B", "cycle_days": 3}
        ]
    }
    r = client.post("/analytics/delivery-forecast", json=payload, headers=HEADERS)
    assert r.status_code == 200
    assert "forecast" in r.json()

def test_invalid_input():
    r = client.post("/analytics/project-health", json={"project": "Test", "tasks": "galat"}, headers=HEADERS)
    assert r.status_code == 422

def test_no_auth_fails():
    payload = {"project": "Test", "tasks": [{"id": "1", "status": "done", "assignee": "A", "cycle_days": 2}]}
    r = client.post("/analytics/project-health", json=payload)
    assert r.status_code == 401