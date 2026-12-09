import csv
import json
from collections import defaultdict
from datetime import date, datetime
from .validation import validate_row

def _parse_date(s):
    if not s:
        return None
    try:
        return datetime.strptime(s, "%Y-%m-%d").date()
    except ValueError:
        return None

def process_tasks_streaming(csv_path, today=None):
    if today is None:
        today = date.today()
    elif isinstance(today, str):
        today = _parse_date(today)

    per_user = defaultdict(lambda: {
        "total": 0, "done": 0, "overdue": 0, "hours": 0.0
    })
    total = 0
    done_total = 0
    overdue_total = 0
    errors = []

    with open(csv_path, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for line_no, raw in enumerate(reader, start=2):
            clean, err = validate_row(raw, line_no)
            if err:
                errors.append(err)
                continue

            total += 1
            u = per_user[clean["assignee"]]
            u["total"] += 1
            u["hours"] += clean["hours_spent"]

            is_done = clean["status"] == "done"
            if is_done:
                done_total += 1
                u["done"] += 1

            due = _parse_date(clean["due_date"])
            is_overdue = due is not None and due < today and not is_done
            if is_overdue:
                overdue_total += 1
                u["overdue"] += 1

    summary = {
        "total_tasks": total,
        "completed_tasks": done_total,
        "overdue_tasks": overdue_total,
        "completion_rate": round(done_total / total * 100, 2) if total else 0.0,
        "by_assignee": {
            name: {
                "total": v["total"],
                "done": v["done"],
                "overdue": v["overdue"],
                "hours": round(v["hours"], 2),
                "completion_rate": round(v["done"] / v["total"] * 100, 2) if v["total"] else 0.0,
            }
            for name, v in sorted(per_user.items())
        },
        "errors_count": len(errors),
    }
    return summary, errors

def summarize_by_assignee(summary):
    return summary["by_assignee"]

def write_reports(summary, errors, csv_out=None, json_out=None):
    if json_out:
        with open(json_out, "w", encoding="utf-8") as f:
            json.dump({**summary, "errors": errors}, f, indent=2)

    if csv_out:
        with open(csv_out, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["assignee", "total", "done", "overdue", "hours", "completion_rate"])
            for name, v in summary["by_assignee"].items():
                w.writerow([name, v["total"], v["done"], v["overdue"], v["hours"], v["completion_rate"]])