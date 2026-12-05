import Container from "@/components/Container";
import AdminLoginForm from "@/components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <section className="section-y">
      <Container className="max-w-sm">
        <h1 className="font-display text-3xl font-extrabold">Admin Login</h1>
        <p className="mt-2 mb-8 text-sm text-fg-dim">Sirf owner ke liye.</p>
        <AdminLoginForm />
      </Container>
    </section>
  );
}