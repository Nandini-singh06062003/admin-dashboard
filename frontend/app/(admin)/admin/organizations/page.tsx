export default function Page() {
  const orgs = [
    { id: 1, name: "Tech Solutions", members: 12, projects: 5 },
    { id: 2, name: "Design Studio", members: 8, projects: 3 },
    { id: 3, name: "Marketing Hub", members: 15, projects: 7 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Organizations</h1>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead>
          <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Members</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Projects</th>
          </tr>
        </thead>
        <tbody>
          {orgs.map((org) => (
            <tr key={org.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{org.id}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{org.name}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{org.members}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{org.projects}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}