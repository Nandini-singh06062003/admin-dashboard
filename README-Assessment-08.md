# WorkSphere - Assessment 08
## Third-Party Integrations and MCP Tools

## 1. Project Overview
WorkSphere is a Team Collaboration / Project Management Web App.
In Assessment 08, we integrated third-party services - Email, Object Storage, Webhooks and Sandbox Payment - and built MCP tools for safe AI tool calling.

## 2. Features
- POST /integrations/email - Send email via provider
- POST /integrations/upload - Upload file to object storage
- POST /integrations/subscription - Create sandbox subscription
- POST /webhooks/payment - Secure webhook receiver
- GET /integrations/list - List all integrations data
- GET /mcp/tools - List available MCP tools
- POST /mcp/call - Call an MCP tool safely
- GET /mcp/audit - Audit log of tool calls

## 3. Email Integration
- send_email(to, subject, body) simulates email provider
- Validates email format before sending
- Stores sent emails with id and status

## 4. Object Storage Integration
- upload_file(filename, content) simulates S3 / object storage
- Returns file_id, size and public URL
- Files stored with metadata

## 5. Sandbox Payment / Subscription
- create_subscription(user_id, plan) creates subscription
- Plans: free, pro, team
- Invalid plan is rejected
- No real money is used, sandbox only

## 6. Webhook - Signature Verify + Duplicate Prevention
- Webhook uses HMAC-SHA256 signature with secret key
- verify_signature() checks signature before processing
- Invalid signature = rejected
- PROCESSED_EVENTS set stores processed event_ids
- Same event_id again = duplicate, not processed twice
- This prevents replay attacks and double payment processing

## 7. AI Extension - MCP Tools
- Tool 1: search_tasks - READ ONLY, scope tasks:read, timeout 5s
- Tool 2: create_task - WRITE, scope tasks:write, timeout 10s
- Each tool has name, description, JSON schema, scope and timeout
- Tool output is validated before returning to model
- Blocked: Arbitrary SQL (DROP, DELETE FROM), Shell (rm -rf, ;, &&), Arbitrary URL (http://, https://)
- Write operations need explicit approval (approved=True)
- Idempotency: Same idempotency_key returns same task, no duplicate
- Audit: Every tool call logged in AUDIT with tool, args and status
- Compensating action: Duplicate / failed write can be checked via audit log and retried safely

## 8. How To Run
pip install fastapi uvicorn httpx pytest
python -m uvicorn worksphere_analytics.main:app --reload
Open: http://127.0.0.1:8000/docs

## 9. How To Test
python -m pytest tests/test_integrations.py -v
Result: 3 passed

## 10. Design Decisions
- Fake providers used for simplicity, same interface works with SendGrid, S3, Stripe in production
- Secrets stored in constant, in production use environment variables
- Webhook idempotency prevents double processing
- MCP tools separate read-only and write tools for safety

## 11. Conclusion
In Assessment 08, we built secure third-party integrations with webhook signature verification and duplicate prevention, plus safe MCP tool calling with validation, approval, idempotency and audit. This fulfills all requirements of Assessment 08.

Status: Assessment 08 - COMPLETED