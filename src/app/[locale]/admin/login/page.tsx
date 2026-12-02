import AdminLoginForm from "@/components/Admin/AdminLoginForm";

export const metadata = { title: "Admin sign in", robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <AdminLoginForm />
    </main>
  );
}