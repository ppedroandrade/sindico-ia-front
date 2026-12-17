"use client"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { apiRequest, type Reservation } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
export default function ChecklistPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [reservation, setReservation] = useState<Reservation>()
  const [verified, setVerified] = useState<Record<string, boolean>>({})
  const [notes, setNotes] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    apiRequest("/reservations")
      .then((rows) => {
        const found = (rows as Reservation[]).find(
          (r) =>
            r.id === id &&
            r.cleaningStatus === "pending" &&
            ["confirmed", "completed"].includes(r.status) &&
            Date.parse(r.endTime) <= Date.now(),
        )
        if (found) setReservation(found)
        else setError("Esta reserva não está disponível para limpeza.")
      })
      .catch(() => setError("Não foi possível carregar a reserva."))
  }, [id])
  const pending = reservation?.area.items.filter((i) => !verified[i.id]) ?? []
  async function save() {
    if (!reservation || saving) return
    const missing = pending.length
      ? "Itens não conferidos: " + pending.map((i) => i.name + " (" + i.quantity + ")").join(", ")
      : ""
    setSaving(true)
    try {
      await apiRequest("/reservations/" + id + "/cleaning", {
        method: "PATCH",
        body: JSON.stringify({
          itemsVerified: !pending.length,
          notes: [missing, notes.trim()].filter(Boolean).join("\n"),
        }),
      })
      router.replace("/limpeza/historico")
    } catch {
      setError("Falha ao registrar. Confira a conexão e tente novamente.")
      setSaving(false)
    }
  }
  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-5">
        <Link className="underline" href="/limpeza">
          Voltar às áreas
        </Link>
        <h1 className="text-2xl font-bold">Conferência de limpeza</h1>
        {error && <p role="alert">{error}</p>}
        {!reservation && !error && <p>Carregando reserva…</p>}
        {reservation && (
          <Card className="p-5 space-y-4">
            <h2 className="font-semibold text-lg">
              {reservation.area.name} · {new Date(reservation.endTime).toLocaleDateString("pt-BR")}
            </h2>
            {reservation.area.items.length > 0 ? (
              <p>
                Marque os itens encontrados na quantidade indicada. Os demais ficarão registrados como
                divergências.
              </p>
            ) : (
              <p>Não há itens cadastrados nesta área.</p>
            )}
            {reservation.area.items.map((i) => (
              <label key={i.id} className="flex gap-3 items-center border-b py-3">
                <input
                  className="size-5"
                  type="checkbox"
                  checked={!!verified[i.id]}
                  onChange={(e) => setVerified({ ...verified, [i.id]: e.target.checked })}
                />
                {i.name} × {i.quantity}
              </label>
            ))}
            <label className="block" htmlFor="notes">
              Observações {pending.length > 0 ? "(descreva as divergências)" : "(opcional)"}
            </label>
            <Textarea id="notes" maxLength={1500} value={notes} onChange={(e) => setNotes(e.target.value)} />
            <Button disabled={saving || (pending.length > 0 && !notes.trim())} onClick={save}>
              {saving ? "Registrando…" : pending.length ? "Concluir com divergências" : "Concluir limpeza"}
            </Button>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
