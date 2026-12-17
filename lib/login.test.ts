import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { login } from "./login"
import { consumeLoginReason, consumePostLoginRedirect, setPostLoginRedirect } from "./auth-redirect"

function storage() {
  const values = new Map<string, string>()
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  }
}

beforeEach(() => {
  vi.stubGlobal("window", {})
  vi.stubGlobal("localStorage", storage())
  vi.stubGlobal("sessionStorage", storage())
})
afterEach(() => vi.unstubAllGlobals())

it("envia o identificador sem espaços e troca a sessão sem reutilizar a unidade", async () => {
  localStorage.setItem("token", "antigo")
  localStorage.setItem("userUnit", "301")
  const user = { role: "admin", email: "admin@example.org" }
  const send = vi.fn().mockResolvedValue(Response.json({ user, access_token: "novo" }))
  vi.stubGlobal("fetch", send)
  await expect(login(" admin ", " senha ")).resolves.toEqual(user)
  expect(send).toHaveBeenCalledWith(expect.stringMatching(/\/auth\/login$/), {
    method: "POST", body: JSON.stringify({ login: "admin", password: " senha " }),
    headers: { "Content-Type": "application/json" },
  })
  expect(localStorage.getItem("userUnit")).toBeNull()
  expect(localStorage.getItem("token")).toBe("novo")
})

it.each([401, 403, 429])("não cria sessão com erro %s", async (status) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({}, { status })))
  await expect(login("user", "senha")).rejects.toMatchObject({ status })
  expect(localStorage.getItem("token")).toBeNull()
})

it("preserva o caminho até o login e o usa uma única vez", () => {
  setPostLoginRedirect("/reservas", "session_expired")
  expect(consumeLoginReason()).toBe("session_expired")
  expect(consumeLoginReason()).toBeUndefined()
  expect(consumePostLoginRedirect().path).toBe("/reservas")
  expect(consumePostLoginRedirect().path).toBeUndefined()
})

it.each(["/\\externo.test", "/login?x", "/a/..//externo.test"])("descarta destino inválido %s", (path) => {
  setPostLoginRedirect(path)
  expect(consumePostLoginRedirect().path).toBeUndefined()
})
