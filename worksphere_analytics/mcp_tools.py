# MCP Tools - Tool Calling with validation, no arbitrary SQL/Shell/URL
TOOLS = [
    {"name": "search_tasks", "description": "Search tasks by keyword - READ ONLY", "type": "read-only", "scope": "tasks:read", "timeout": 5},
    {"name": "create_task", "description": "Create a new task - WRITE, needs approval + idempotency", "type": "write", "scope": "tasks:write", "timeout": 10},
]

TASKS_DB = [{"id": "1", "title": "Homepage design"}, {"id": "2", "title": "API integration"}]
AUDIT = []
CREATED = {}

def call_tool(name: str, args: dict, approved: bool = False, idempotency_key: str = ""):
    # 1. Tool exists?
    tool = next((t for t in TOOLS if t["name"] == name), None)
    if not tool:
        return {"error": "Unknown tool"}
    # 2. Block dangerous patterns
    bad = ["DROP", "DELETE FROM", "rm -rf", "http://", "https://", ";", "&&"]
    for v in str(args.values()):
        for b in bad:
            if b in v:
                return {"error": f"Blocked unsafe input: {b}"}
    # 3. Read-only tool
    if name == "search_tasks":
        q = args.get("query", "")
        result = [t for t in TASKS_DB if q.lower() in t["title"].lower()]
        AUDIT.append({"tool": name, "args": args, "status": "success"})
        return {"result": result}
    # 4. Write tool - needs approval + idempotency
    if name == "create_task":
        if not approved:
            return {"error": "Approval required for write operation"}
        if idempotency_key in CREATED:
            return {"result": CREATED[idempotency_key], "duplicate": True}
        task = {"id": str(len(TASKS_DB)+1), "title": args.get("title", "")}
        TASKS_DB.append(task)
        CREATED[idempotency_key] = task
        AUDIT.append({"tool": name, "args": args, "status": "success"})
        return {"result": task}