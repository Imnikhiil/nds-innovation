import Image from "next/image";
import AdminLoginForm from "@/components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <div className="ad-login">
      <div className="ad-login-card">
        <Image src="/images/nds-logo-square.png" alt="" width={72} height={72} priority className="ad-login-logo" />
        <h1>NDS Admin</h1>
        <p>Owner access only.</p>
        <AdminLoginForm />
      </div>
    </div>
  );
}