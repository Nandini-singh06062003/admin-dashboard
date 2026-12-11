import { members } from "@/lib/data";
export default function ManagerMembers() {
  const onlyMembers = members.filter(m => m.role === "Member");
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Members</h1>
      <p className="text-gray-500">Only members under you</p>
      <div className="mt-4 bg-white border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50"><tr><th className="text-left p-4">ID</th><th className="text-left p-4">Name</th><th className="text-left p-4">Email</th><th className="text-left p-4">Role</th></tr></thead>
          <tbody>
            {onlyMembers.map(m => (
              <tr key={m.id} className="border-t"><td className="p-4">{m.id}</td><td className="p-4">{m.name}</td><td className="p-4">{m.email}</td><td className="p-4">{m.role}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}