export default function Page() {
  const members = [
    { id: 1, name: "Rahul Sharma", email: "rahul@test.com", role: "Admin" },
    { id: 2, name: "Priya Verma", email: "priya@test.com", role: "Manager" },
    { id: 3, name: "Amit Patel", email: "amit@test.com", role: "Member" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Members</h1>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead>
          <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Email</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Role</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.id}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.name}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.email}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}