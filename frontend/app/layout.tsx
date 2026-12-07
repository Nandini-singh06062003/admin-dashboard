import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, display: "flex", fontFamily: "sans-serif", background: "#f4f4f5" }}>
        <div style={{ width: "220px", background: "#111827", color: "white", minHeight: "100vh", padding: "20px" }}>
          <h2 style={{ marginBottom: "30px" }}>Project App</h2>
          <p>📊 Dashboard</p>
          <p>🏢 Organizations</p>
          <p>📁 Projects</p>
          <p>✅ Tasks</p>
          <p>👥 Members</p>
        </div>

        <div style={{ flex: 1, padding: "20px" }}>
          {children}
        </div>
      </body>
    </html>
  );
}