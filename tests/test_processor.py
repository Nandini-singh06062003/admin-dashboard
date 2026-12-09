from worksphere_analytics.processor import process_tasks_streaming

def test_summary(tmp_path):
    csv_file = tmp_path / "tasks.csv"
    csv_file.write_text(
        "task_id,title,assignee,status,due_date,completed_at,hours_spent\n"
        "T1,Task 1,Nandini,done,2026-12-01,2026-12-01,4\n"
        "T2,Task 2,Nandini,todo,2026-11-01,,0\n"
        "T3,Task 3,Rahul,done,2026-12-01,2026-12-01,2\n"
    )
    summary, errors = process_tasks_streaming(str(csv_file), today="2026-12-09")

    assert summary["total_tasks"] == 3
    assert summary["completed_tasks"] == 2
    assert summary["overdue_tasks"] == 1
    assert summary["by_assignee"]["Nandini"]["total"] == 2
    assert errors == []

def test_invalid_rows_skipped(tmp_path):
    csv_file = tmp_path / "bad.csv"
    csv_file.write_text(
        "task_id,title,assignee,status,due_date,completed_at,hours_spent\n"
        "T1,Good,Nandini,done,2026-12-01,2026-12-01,1\n"
        ",Bad,,bad_status,not-a-date,,xyz\n"
    )
    summary, errors = process_tasks_streaming(str(csv_file), today="2026-12-09")
    assert summary["total_tasks"] == 1
    assert len(errors) == 1