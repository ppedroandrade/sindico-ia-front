"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { ApiError, apiRequest, type User } from "@/lib/api"
import { publishCurrentUser } from "@/components/auth-context"
import { setPostLoginRedirect } from "@/lib/auth-redirect"

export function AuthCheck({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isChecking, setIsChecking] = useState(true)

  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function checkAuth() {
      if (pathname === "/login") {
        setIsChecking(false)
        return
      }

      const token = localStorage.getItem("token")
      if (!token) {
        setPostLoginRedirect(pathname)
        router.replace("/login")
        return
      }

      try {
        const fetchedUser = (await apiRequest("/auth/me")) as User
        if (!isMounted) return

        localStorage.setItem("isAuthenticated", "true")
        localStorage.setItem("userEmail", fetchedUser.email)
        localStorage.setItem("userRole", fetchedUser.role)
        localStorage.setItem("userName", fetchedUser.name)
        if (fetchedUser.apartment) localStorage.setItem("userUnit", fetchedUser.apartment)
        else localStorage.removeItem("userUnit")
        publishCurrentUser(fetchedUser)

        const adminOnlyRoutes = ["/painel", "/usuarios", "/estrutura", "/relatorios", "/auditoria", "/configuracoes", "/limpeza/relatorios", "/areas-comuns"]
        const isAdminRoute = adminOnlyRoutes.some((route) =>
          pathname === route || pathname.startsWith(route + "/"),
        )

        const isCleaningRoute = pathname === "/limpeza" || pathname.startsWith("/limpeza/")
        if ((fetchedUser.role !== "admin" && isAdminRoute)
          || (fetchedUser.role === "morador" && isCleaningRoute)
          || (fetchedUser.role === "limpeza" && !isCleaningRoute && pathname !== "/conta")) {
          if (fetchedUser.role === "limpeza") {
            router.replace("/limpeza")
          } else {
            router.replace("/avisos")
          }
          return
        }
        setIsChecking(false)
      } catch (error) {
        if (!isMounted) return
        if (!(error instanceof ApiError) || ![401, 403].includes(error.status)) {
          setFailed(true)
          return
        }
        for (const key of ["token", "isAuthenticated", "userEmail", "userRole", "userName", "userUnit"]) {
          localStorage.removeItem(key)
        }
        setPostLoginRedirect(pathname, "session_expired")
        router.replace("/login")
      }
    }

    checkAuth()
    return () => {
      isMounted = false
    }
  }, [router, pathname])

  if (failed) {
    return <div role="alert" className="p-6 text-center">
      Não foi possível verificar sua sessão. <button className="underline" onClick={() => window.location.reload()}>Tentar novamente</button>
    </div>
  }

  if (isChecking && pathname !== "/login") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return <>{children}</>
}
