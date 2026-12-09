export default function Page() {
  const projects = [
    { id: 1, name: "Website Redesign", org: "Tech Solutions", status: "In Progress" },
    { id: 2, name: "Mobile App", org: "Design Studio", status: "Completed" },
    { id: 3, name: "Marketing Campaign", org: "Marketing Hub", status: "Pending" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Projects</h1>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead>
          <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Project Name</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Organization</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{p.id}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{p.name}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{p.org}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}