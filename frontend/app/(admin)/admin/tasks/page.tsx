export default function Page() {
  const tasks = [
    { id: 1, title: "Design Homepage", project: "Website Redesign", status: "Done" },
    { id: 2, title: "Fix Login Bug", project: "Mobile App", status: "In Progress" },
    { id: 3, title: "Create Poster", project: "Marketing Campaign", status: "Pending" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Tasks</h1>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
        <thead>
          <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Task</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Project</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{t.id}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{t.title}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{t.project}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}