from datetime import datetime

VALID_STATUSES = {"todo", "in_progress", "done", "blocked"}

def validate_row(row, line_no):
    errors = []
    task_id = (row.get("task_id") or "").strip()
    title = (row.get("title") or "").strip()
    assignee = (row.get("assignee") or "").strip()
    status = (row.get("status") or "").strip().lower()
    due_date = (row.get("due_date") or "").strip()
    completed_at = (row.get("completed_at") or "").strip()
    hours = (row.get("hours_spent") or "").strip()

    if not task_id:
        errors.append("missing task_id")
    if not title:
        errors.append("missing title")
    if not assignee:
        errors.append("missing assignee")
    if status not in VALID_STATUSES:
        errors.append(f"invalid status: {status}")

    for field, val in [("due_date", due_date), ("completed_at", completed_at)]:
        if val:
            try:
                datetime.strptime(val, "%Y-%m-%d")
            except ValueError:
                errors.append(f"bad {field}: {val}")

    try:
        hours_val = float(hours) if hours else 0.0
        if hours_val < 0:
            errors.append("negative hours_spent")
    except ValueError:
        errors.append(f"bad hours_spent: {hours}")
        hours_val = 0.0

    if errors:
        return None, f"Line {line_no}: {'; '.join(errors)}"

    return {
        "task_id": task_id,
        "title": title,
        "assignee": assignee,
        "status": status,
        "due_date": due_date,
        "completed_at": completed_at,
        "hours_spent": hours_val,
    }, None