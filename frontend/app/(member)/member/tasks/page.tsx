import { tasks } from "@/lib/data";
export default function MemberTasks() {
  const myTasks = tasks.filter(t => t.assignedTo === "Amit Patel");
  return (
    <div className="p-6"><h1 className="text-2xl font-bold">My Tasks</h1>
      {myTasks.map(t => <div key={t.id} className="border p-4 mt-3 bg-white rounded-lg">{t.title} - {t.project} - {t.status}</div>)}
    </div>
  );
}