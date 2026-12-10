import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from fastapi.testclient import TestClient
from worksphere_analytics.main import app

client = TestClient(app)

def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}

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
    r = client.post("/analytics/delivery-forecast", json=payload)
    assert r.status_code == 200
    assert "forecast" in r.json()