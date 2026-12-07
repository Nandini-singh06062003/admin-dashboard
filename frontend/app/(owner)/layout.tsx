export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div style={{ background: "#1a1a1a", color: "white", padding: "15px" }}>
        Owner Panel - Dashboard
      </div>
      <div style={{ padding: "20px" }}>{children}</div>
    </div>
  );
}