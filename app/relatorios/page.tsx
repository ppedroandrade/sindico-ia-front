"use client"
import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { apiRequest } from "@/lib/api"
import { formatCurrency } from "@/lib/format"
type Totals = Record<string, number>
const labels: Record<string, string> = {
  residents: "Moradores",
  commonAreas: "Áreas comuns",
  pendingReservations: "Reservas pendentes",
  openOccurrences: "Ocorrências abertas",
  announcements: "Avisos",
  total: "Total lançado",
  paid: "Recebido",
  pending: "Pendente",
  overdue: "Em atraso",
  open: "Em aberto",
  in_progress: "Em andamento",
  resolved: "Resolvidas",
  cancelled: "Canceladas",
  confirmed: "Confirmadas",
  completed: "Concluídas",
}
function count(rows: { status: string }[]) {
  const counts: Totals = {}
  for (const { status } of rows) counts[status] = (counts[status] ?? 0) + 1
  return counts
}
export default function RelatoriosPage() {
  const [sections, setSections] = useState<Record<string, Totals>>()
  const [error, setError] = useState(false)
  async function load() {
    setError(false)
    try {
      const [summary, finance, issues, bookings] = await Promise.all(
        ["/dashboard/summary", "/payments/report", "/occurrences", "/reservations"].map((path) =>
          apiRequest(path),
        ),
      )
      setSections({
        Condomínio: (summary as { stats: Totals }).stats,
        Financeiro: (finance as { summary: Totals }).summary,
        Ocorrências: count(issues as { status: string }[]),
        Reservas: count(bookings as { status: string }[]),
      })
    } catch {
      setError(true)
    }
  }
  useEffect(() => {
    void load()
  }, [])
  function download() {
    const lines = ["Grupo;Indicador;Valor"]
    for (const [group, values] of Object.entries(sections ?? {}))
      for (const [metric, value] of Object.entries(values))
        lines.push([group, labels[metric] ?? "Outros", String(value).replace(".", ",")].join(";"))
    const url = URL.createObjectURL(new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "resumo-condominio.csv"
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap justify-between gap-3">
          <h1 className="text-2xl font-bold">Relatórios</h1>
          <Button onClick={download} disabled={!sections}>
            Exportar CSV
          </Button>
        </div>
        <p className="text-muted-foreground">
          Resumo de todos os registros do condomínio. Valores financeiros em reais.
        </p>
        {error ? (
          <Button variant="outline" onClick={load}>
            Erro ao carregar. Tentar novamente
          </Button>
        ) : !sections ? (
          <p>Carregando indicadores…</p>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {Object.entries(sections).map(([group, values]) => (
              <Card className="p-5" key={group}>
                <h2 className="font-semibold text-lg">{group}</h2>
                {!Object.keys(values).length && <p>Sem registros.</p>}
                {Object.entries(values).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b py-3 text-sm">
                    <span>{labels[key] ?? "Outros"}</span>
                    <strong>{group === "Financeiro" ? formatCurrency(value) : value}</strong>
                  </div>
                ))}
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
