// Where to send the user back to after login, and why they landed on /login in the
// first place (e.g. an expired session). Kept in sessionStorage instead of the URL
// query string so /login stays a clean URL instead of showing ?redirect=...&reason=...

import { isSafeRedirectPath } from "@/lib/utils"

const REDIRECT_KEY = "postLoginRedirect"
const REASON_KEY = "postLoginReason"

export function setPostLoginRedirect(path: string, reason?: "session_expired") {
  if (typeof window === "undefined") return
  if (isSafeRedirectPath(path)) sessionStorage.setItem(REDIRECT_KEY, path)
  else sessionStorage.removeItem(REDIRECT_KEY)
  if (reason) sessionStorage.setItem(REASON_KEY, reason)
  else sessionStorage.removeItem(REASON_KEY)
}

// A tela pode montar duas vezes no modo estrito. Só o login bem-sucedido consome o destino.
export function consumeLoginReason() {
  if (typeof window === "undefined") return
  const reason = sessionStorage.getItem(REASON_KEY)
  sessionStorage.removeItem(REASON_KEY)
  return reason === "session_expired" ? reason : undefined
}

export function consumePostLoginRedirect() {
  if (typeof window === "undefined") return { path: undefined }
  const path = sessionStorage.getItem(REDIRECT_KEY)
  sessionStorage.removeItem(REDIRECT_KEY)
  return { path: isSafeRedirectPath(path) ? path : undefined }
}
