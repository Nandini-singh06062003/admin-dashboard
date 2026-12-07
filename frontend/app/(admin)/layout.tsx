export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div style={{ background: "black", color: "white", padding: "15px" }}>
        Admin Panel - Sidebar + Header
      </div>
      <div style={{ padding: "20px" }}>{children}</div>
    </div>
  );
}