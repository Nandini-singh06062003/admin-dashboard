from fastapi.testclient import TestClient
from worksphere_analytics.main import app
import hashlib, hmac
client = TestClient(app)

def test_email_upload_payment():
    assert client.post("/integrations/email", json={"to":"a@test.com","subject":"Hi","body":"Hello"}).status_code == 200
    assert client.post("/integrations/upload", json={"filename":"doc.pdf","content":"hello"}).status_code == 200
    assert client.post("/integrations/subscription", json={"user_id":"u1","plan":"pro"}).status_code == 200

def test_webhook_signature_and_duplicate():
    payload = "payment_success"
    sig = hmac.new(b"wh_secret_123", payload.encode(), hashlib.sha256).hexdigest()
    r1 = client.post("/webhooks/payment", json={"event_id":"ev1","payload":payload,"signature":sig})
    assert r1.json()["status"] == "processed"
    r2 = client.post("/webhooks/payment", json={"event_id":"ev1","payload":payload,"signature":sig})
    assert r2.json()["status"] == "duplicate"
    r3 = client.post("/webhooks/payment", json={"event_id":"ev2","payload":payload,"signature":"wrong"})
    assert r3.json()["status"] == "rejected"

def test_mcp_tools():
    assert client.get("/mcp/tools").status_code == 200
    r = client.post("/mcp/call", json={"name":"search_tasks","args":{"query":"Homepage"}})
    assert len(r.json()["result"]) == 1
    r2 = client.post("/mcp/call", json={"name":"create_task","args":{"title":"New Task"},"approved":True,"idempotency_key":"k1"})
    assert r2.json()["result"]["title"] == "New Task"
    r3 = client.post("/mcp/call", json={"name":"create_task","args":{"title":"New Task"},"approved":True,"idempotency_key":"k1"})
    assert r3.json()["duplicate"] == True