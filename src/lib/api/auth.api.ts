import { apiClient } from "./apiClient";

export function loginAdmin(email: string, password: string) {
  return apiClient<{ success: boolean }>("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function logoutAdmin() {
  return apiClient<{ success: boolean }>("/api/auth/logout", { method: "POST" });
}