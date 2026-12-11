import { projects } from "@/lib/data";
export default function OwnerProjects() {
  return (
    <div className="p-6"><h1 className="text-2xl font-bold">Projects</h1>
      {projects.map(p => <div key={p.id} className="border p-4 mt-3 bg-white rounded-lg">{p.name} - {p.status} - {p.owner}</div>)}
    </div>
  );
}