import { getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import { getAdminSession } from "@/lib/auth/getAdminSession";
//import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminDashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Backup check. proxy.ts already blocks visitors without a session.
  const session = await getAdminSession();
  if (!session) {
    redirect({ href: "/admin/login", locale });
  }

  const t = await getTranslations("admin.dashboard");

  // Add future pages here (Donations, Blog...) and they appear in the top bar.
  const navItems = [{ label: t("home"), href: "/admin" }];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-lg font-bold text-emerald-800">{t("title")}</span>

            <nav className="flex items-center gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-gray-700 hover:text-emerald-700"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* <LogoutButton /> */}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}