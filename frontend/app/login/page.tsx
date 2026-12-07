import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main style={{ maxWidth: 420, margin: "60px auto", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Welcome Back</h1>
      <p style={{ textAlign: "center", color: "#666" }}>Login to continue to WorkSphere</p>
      <div style={{ border: "1px solid #ddd", padding: 20, borderRadius: 10, marginTop: 20 }}>
        <LoginForm />
      </div>
    </main>
  );
}