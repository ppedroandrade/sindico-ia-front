"use client"
import Link from "next/link"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Building2, Eye, EyeOff, Lock, Mail, TriangleAlert } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { ApiError, type UserRole } from "@/lib/api"
import { login } from "@/lib/login"
import { consumePostLoginRedirect, consumeLoginReason } from "@/lib/auth-redirect"

const roleRedirect: Record<UserRole, string> = {
  admin: "/painel",
  morador: "/avisos",
  limpeza: "/limpeza",
}

type FormAlert = {
  title: string
  description: string
  variant: "destructive" | "warning"
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<FormAlert | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const reason = consumeLoginReason()
    if (reason === "session_expired") {
      setAlert({
        title: "Sessão expirada",
        description: "Sua sessão expirou. Faça login novamente para continuar.",
        variant: "warning",
      })
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoading) return

    if (!email.trim() || !password) {
      setAlert({
        title: "Preencha os campos",
        description: "Informe seu e-mail ou usuário e sua senha para continuar.",
        variant: "warning",
      })
      return
    }

    setAlert(null)
    setIsLoading(true)

    try {
      const user = await login(email, password)

      toast({
        title: "Login realizado com sucesso!",
        description: "Bem-vindo ao Síndico IA",
        variant: "success",
      })

      const { path: redirectPath } = consumePostLoginRedirect()
      const destination = redirectPath ?? roleRedirect[user.role]
      router.replace(destination)
    } catch (error: unknown) {
      let title = "Não foi possível entrar"
      let description = "Não foi possível autenticar. Tente novamente."
      let variant: "destructive" | "warning" = "destructive"

      if (error instanceof ApiError) {
        if (error.status === 0) {
          title = "Falha de conexão"
          description = "Não foi possível conectar ao servidor. Verifique sua internet e tente novamente."
        } else if (error.status === 401) {
          title = "Credenciais inválidas"
          description = "Usuário ou senha incorretos. Verifique os dados e tente novamente."
        } else if (error.status === 403) {
          title = "Conta desativada"
          description = error.message || "Esta conta foi desativada. Entre em contato com o síndico."
          variant = "warning"
        } else if (error.status === 429) {
          title = "Muitas tentativas"
          description = "Você tentou entrar várias vezes seguidas. Aguarde um instante antes de tentar novamente."
          variant = "warning"
        } else if (error.status >= 500) {
          title = "Erro interno do servidor"
          description = "Algo deu errado do nosso lado. Tente novamente em instantes."
        } else {
          description = error.message
        }
      } else {
        title = "Erro inesperado"
        description = "Ocorreu um erro inesperado. Tente novamente."
      }

      setAlert({ title, description, variant })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-sidebar px-14 py-12 text-sidebar-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sidebar-primary/20 blur-3xl"
        />

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sidebar-primary">
            <Building2 className="h-6 w-6 text-sidebar-primary-foreground" />
          </div>
          <span className="font-heading text-lg font-semibold">Síndico IA</span>
        </div>

        <div className="relative max-w-md space-y-6">
          <p className="font-heading text-4xl font-semibold leading-[1.15] text-balance">
            A administração do seu condomínio, organizada em um só lugar.
          </p>
          <p className="text-sidebar-foreground/70 text-base leading-relaxed">
            Financeiro, reservas, ocorrências e portaria acessíveis para síndico, moradores e equipe de limpeza —
            cada um com sua própria visão.
          </p>
        </div>

        <p className="relative text-xs text-sidebar-foreground/50">
          &copy; {new Date().getFullYear()} Síndico IA. Gestão condominial.
        </p>
      </div>

      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-heading text-2xl font-semibold">Síndico IA</h1>
            <p className="text-sm text-muted-foreground">Portal do condomínio</p>
          </div>

          <div className="hidden space-y-1 lg:block">
            <h2 className="font-heading text-2xl font-semibold">Entrar na sua conta</h2>
            <p className="text-sm text-muted-foreground">Use o email ou usuário cadastrado pelo síndico.</p>
          </div>

          {alert && (
            <Alert variant={alert.variant}>
              <TriangleAlert />
              <AlertTitle>{alert.title}</AlertTitle>
              <AlertDescription>{alert.description}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleLogin} noValidate className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail ou usuário</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9"
                  aria-invalid={!!alert}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  autoComplete="current-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 pr-9"
                  aria-invalid={!!alert}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>
          </form>
          {process.env.NEXT_PUBLIC_DEMO === "true" && (
            <div className="rounded-xl border bg-muted/40 p-4">
              <p className="mb-3 text-sm">Demonstração local · Preencha um perfil</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries({ admin: "Administrador", morador: "Morador", limpeza: "Limpeza" }).map(
                  ([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className="rounded-lg border bg-background px-3 py-2 text-sm hover:bg-muted"
                      onClick={() => {
                        setEmail(id + "@sindico.com")
                        setPassword("Senha@123")
                      }}
                    >
                      {label}
                    </button>
                  ),
                )}
              </div>
            </div>
          )}
          <Link href="/" className="block text-sm text-center underline underline-offset-4">
            Voltar ao site
          </Link>

          <div className="text-sm text-muted-foreground space-y-2 border-t pt-6">
            <p className="font-medium text-foreground">Use suas credenciais cadastradas</p>
            <p>Para criar seu acesso ou recuperar sua senha, entre em contato com o síndico.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
