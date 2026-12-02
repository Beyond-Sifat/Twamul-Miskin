import { useTranslations } from "next-intl";

export default function AdminHomePage() {
  const t = useTranslations("admin.dashboard");

  return (
    <div>
      <h1 className="text-2xl font-bold text-emerald-800">{t("home")}</h1>
      <p className="mt-2 text-gray-600">{t("welcome")}</p>
    </div>
  );
}