import hashlib, hmac, time, uuid

# --- Storage ---
FILES = {}
def upload_file(filename: str, content: str):
    file_id = str(uuid.uuid4())[:8]
    FILES[file_id] = {"file_id": file_id, "filename": filename, "size": len(content), "url": f"/files/{file_id}/{filename}"}
    return FILES[file_id]

# --- Email (Fake Provider) ---
EMAILS = []
def send_email(to: str, subject: str, body: str):
    if "@" not in to:
        raise ValueError("Invalid email")
    email = {"id": str(uuid.uuid4())[:8], "to": to, "subject": subject, "body": body, "status": "sent"}
    EMAILS.append(email)
    return email

# --- Payment Sandbox ---
SUBSCRIPTIONS = {}
def create_subscription(user_id: str, plan: str):
    if plan not in ["free", "pro", "team"]:
        raise ValueError("Invalid plan")
    sub = {"sub_id": str(uuid.uuid4())[:8], "user_id": user_id, "plan": plan, "status": "active"}
    SUBSCRIPTIONS[sub["sub_id"]] = sub
    return sub

# --- Webhook Signature Verify + Idempotency ---
WEBHOOK_SECRET = "wh_secret_123"
PROCESSED_EVENTS = set()
WEBHOOK_EVENTS = []

def verify_signature(payload: str, signature: str):
    expected = hmac.new(WEBHOOK_SECRET.encode(), payload.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)

def handle_webhook(event_id: str, payload: str, signature: str):
    if not verify_signature(payload, signature):
        return {"status": "rejected", "reason": "Invalid signature"}
    if event_id in PROCESSED_EVENTS:
        return {"status": "duplicate", "message": "Event already processed"}
    PROCESSED_EVENTS.add(event_id)
    WEBHOOK_EVENTS.append({"event_id": event_id, "payload": payload, "time": time.time()})
    return {"status": "processed", "event_id": event_id}