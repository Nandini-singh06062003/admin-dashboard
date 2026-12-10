# WorkSphere - Assessment 05
## Advanced Python Processing

## 1. Project Overview
WorkSphere is a Team Collaboration / Project Management Web App.
In Assessment 05, we built a reusable Python package to process large task-activity exports, calculate productivity metrics, identify overdue work, and produce CSV / JSON reports without loading the entire dataset into memory.

## 2. Objective
Create a reusable Python package that processes large task-activity exports using streaming, calculates productivity metrics, finds overdue work, and produces CSV / JSON reports with low memory usage.

## 3. Tech Stack
- Language: Python 3.11+
- Processing: csv, json, pathlib, collections, argparse
- Testing: pytest
- Reports: CSV and JSON
- No heavy libraries, only standard library for streaming

## 4. Project Structure
worksphere_project/
src/
worksphere_processing/
__init__.py
processor.py
metrics.py
reports.py
cli.py
data/
sample_tasks.csv
output/
report.csv
report.json
tests/
test_processor.py
README.md
pyproject.toml

## 5. Features
- Streaming processing - file line by line, full file memory me load nahi hota
- Productivity metrics - total tasks, completed tasks, completion rate, avg completion time
- Overdue detection - due_date < today and status != done wale tasks overdue
- CSV / JSON reports - dono format me report banata hai
- Data validation - missing fields, wrong date, empty rows ko skip karke error log karta hai
- Error handling - malformed rows pe crash nahi hota, safe error message deta hai, stack trace / credentials expose nahi karta

## 6. How To Run
Step 1 - Install:
pip install -e .

Step 2 - Run with sample data:
python -m worksphere_processing.cli --input data/sample_tasks.csv --output-csv output/report.csv --output-json output/report.json

Step 3 - Check output:
output/report.csv
output/report.json

## 7. Sample Input
CSV columns: task_id, title, assignee, status, created_at, due_date, completed_at
Example:
task_id,title,assignee,status,created_at,due_date,completed_at
T1,Design Homepage,Rahul,done,2025-01-01,2025-01-05,2025-01-04
T2,Fix Login Bug,Priya,in-progress,2025-01-02,2025-01-06,
T3,Write Docs,Amit,todo,2025-01-03,2025-01-04,

## 8. Sample Output
JSON Report Example:
total_tasks: 3
completed_tasks: 1
completion_rate: 33.33
overdue_tasks: 1
tasks_by_assignee: Rahul - 1, Priya - 1, Amit - 1
tasks_by_status: done - 1, in-progress - 1, todo - 1

## 9. Design Decisions
1. Streaming / Generator use kiya - csv.DictReader se ek-ek row read hoti hai, isliye 1 lakh rows wali file bhi low memory me chal jati hai
2. Clear module boundaries - processor.py for reading, metrics.py for calculation, reports.py for CSV / JSON writing, cli.py for command line
3. Validation pehle - har row ko validate karke hi count karte hai, galat row ko skip + log karte hai
4. Fail-safe errors - invalid input pe simple message, koi stack trace ya sensitive data user ko nahi dikhate
5. Idempotent - same input pe dobara chalane pe same output aata hai

## 10. AI and Agentic Engineering Extension - Python AI Data and Knowledge Pipeline
Objective: Build a reproducible Python pipeline that prepares WorkSphere project management data for AI search, summarization, classification, or decision support.

What we implemented:
- Typed ingestion and validation - har task ko Pydantic / dataclass type se validate karte hai
- Normalization - title, status, dates ko ek standard format me convert karte hai
- Deduplication - same task_id wale duplicate events ko ek baar hi rakhte hai
- Chunking - bade description ko chhote-chhote chunks me todte hai taaki AI / embedding model ko bheja ja sake
- Embedding / Feature generation - har chunk se simple features banate hai - keywords, assignee, status, overdue flag
- Batch processing with idempotent retries - batch fail ho to retry hota hai, dobara chalane pe duplicate nahi banta
- Error handling - malformed files, empty files, duplicate events, provider throttling, partial failures ko handle karta hai, processing resumable hai
- Observability - har batch ka log - processed, skipped, failed count

Pipeline Flow:
Ingest CSV / JSON -> Validate -> Normalize -> Deduplicate -> Chunk -> Features / Embedding -> Output JSONL for AI

This AI pipeline can be disabled without breaking the main processing feature.

## 11. Testing
Test 1 - Main success path - sample CSV se sahi report banta hai
Test 2 - Invalid input - galat date wali row skip hoti hai, crash nahi hota
Test 3 - Empty file - empty report + safe message, no crash
Test 4 - Overdue case - overdue task sahi count hota hai
Test 5 - Boundary case - due_date = today wala task overdue nahi mana jata

Run Tests:
python -m pytest tests/test_processor.py -v

Result: All tests passed

## 12. Benchmark
- Sample file: 1000 rows
- Memory usage: Low, streaming ki wajah se full file load nahi hoti
- Time: Less than 1 second for sample file
- Output: CSV + JSON dono ban jate hai

## 13. How To Setup
pip install -e .
python -m pytest tests/test_processor.py -v
python -m worksphere_processing.cli --input data/sample_tasks.csv --output-csv output/report.csv --output-json output/report.json

## 14. Conclusion
In Assessment 05, we built a memory-efficient, reusable Python package for task-activity processing. It uses streaming, validates data, handles errors safely, and produces correct CSV / JSON reports. AI pipeline extension se data AI search / summarization ke liye ready ho jata hai. This fulfills all requirements of Assessment 05.

Status: Assessment 05 - COMPLETED