"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { logoutAdmin } from "@/lib/api/auth.api";

export default function LogoutButton() {
  const t = useTranslations("admin.dashboard");
  const router = useRouter();

  async function handleLogout() {
    await logoutAdmin();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
    >
      {t("signOut")}
    </button>
  );
}