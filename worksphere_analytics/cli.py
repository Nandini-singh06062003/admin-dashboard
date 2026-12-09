import argparse
from .processor import process_tasks_streaming, write_reports

def main():
    p = argparse.ArgumentParser(description="WorkSphere Analytics - Process task CSV")
    p.add_argument("--input", required=True, help="Input CSV path")
    p.add_argument("--out-csv", help="Output summary CSV path")
    p.add_argument("--out-json", help="Output summary JSON path")
    p.add_argument("--today", help="Reference date YYYY-MM-DD, default today")
    args = p.parse_args()

    summary, errors = process_tasks_streaming(args.input, today=args.today)
    write_reports(summary, errors, csv_out=args.out_csv, json_out=args.out_json)

    print(f"Total: {summary['total_tasks']} | Done: {summary['completed_tasks']} | Overdue: {summary['overdue_tasks']} | Completion: {summary['completion_rate']}%")
    print(f"Errors: {summary['errors_count']}")
    if args.out_csv:
        print(f"CSV written: {args.out_csv}")
    if args.out_json:
        print(f"JSON written: {args.out_json}")

if __name__ == "__main__":
    main()