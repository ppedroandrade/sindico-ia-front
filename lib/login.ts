import { apiRequest, type User } from "@/lib/api"

export async function login(identifier: string, password: string) {
  const response = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ login: identifier.trim(), password }),
  }) as { access_token: string; user: User }

  const { access_token: token, user } = response
  if (!token || !user?.email || !["admin", "limpeza", "morador"].includes(user.role)) {
    throw new Error("Resposta de autenticação inválida")
  }
  localStorage.setItem("token", token)
  localStorage.setItem("isAuthenticated", "true")
  localStorage.setItem("userEmail", user.email)
  localStorage.setItem("userRole", user.role)
  localStorage.setItem("userName", user.name ?? "")
  if (user.apartment) localStorage.setItem("userUnit", user.apartment)
  else localStorage.removeItem("userUnit")
  return user
}
