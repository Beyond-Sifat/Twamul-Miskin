"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation"; // adds /bn or /en for us
import { loginAdmin } from "@/lib/api/auth.api";

// Eye icon. When `crossed` is true, a line is drawn through it ("hide").
function EyeIcon({ crossed }: { crossed: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {crossed && <path d="M4 4l16 16" />}
    </svg>
  );
}

export default function AdminLoginForm() {
  const t = useTranslations("admin.login");
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // false = dots, true = readable
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      // 401 = wrong email or password. Anything else = a different problem.
      const status = (err as { status?: number }).status;
      setError(status === 401 ? t("invalidCredentials") : t("failed"));
      setLoading(false);
    }
  }

  const inputClass = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm";

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm space-y-4 rounded-lg border border-gray-200 p-6"
    >
      <h1 className="text-2xl font-bold text-emerald-800">{t("title")}</h1>

      <input
        className={inputClass}
        type="email"
        placeholder={t("email")}
        autoComplete="username"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      {/* Password box with the show/hide button inside it */}
      <div className="relative">
        <input
          className={`${inputClass} pr-10`} // pr-10 keeps the text away from the button
          type={showPassword ? "text" : "password"}
          placeholder={t("password")}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="button" // important: "button" so it does NOT submit the form
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? t("hidePassword") : t("showPassword")}
          aria-pressed={showPassword}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-gray-700"
        >
          <EyeIcon crossed={showPassword} />
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
      >
        {loading ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}