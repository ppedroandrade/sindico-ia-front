"use client"
import { useEffect, useState } from "react"
import { apiRequest, type User } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
type Unit = { id: string; block?: string; number: string; residents: { id: string; user: User }[] }
export function ResidentLinks() {
  const [units, setUnits] = useState<Unit[]>([])
  const [people, setPeople] = useState<User[]>([])
  const [unit, setUnit] = useState("")
  const [resident, setResident] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const selected = units.find((u) => u.id === unit)
  useEffect(() => {
    Promise.all([apiRequest("/operations/units"), apiRequest("/users")])
      .then(([u, p]) => {
        setUnits(u as Unit[])
        setPeople((p as User[]).filter((x) => x.role === "morador" && x.active))
      })
      .catch(() => setMessage("Não foi possível carregar os cadastros."))
  }, [])
  async function save(id?: string) {
    if (id && !window.confirm("Remover o vínculo com essa unidade? O cadastro do morador será mantido.")) return
    setBusy(true)
    try {
      if (id) await apiRequest("/operations/unit-residents/" + id, { method: "DELETE" })
      else
        await apiRequest("/operations/units/" + unit + "/residents", {
          method: "POST",
          body: JSON.stringify({ userId: resident }),
        })
      setUnits((await apiRequest("/operations/units")) as Unit[])
      setResident("")
      setMessage(id ? "Vínculo removido." : "Morador vinculado.")
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Não foi possível salvar.")
    } finally {
      setBusy(false)
    }
  }
  return (
    <Card className="p-5 space-y-4">
      <h2 className="text-xl font-semibold">Moradores por unidade</h2>
      <p className="text-sm text-muted-foreground">
        O vínculo permite consultar as encomendas da unidade. O proprietário também tem acesso.
      </p>
      <div className="flex flex-wrap gap-3">
        <select
          disabled={busy}
          className="max-w-full border bg-background p-2 rounded-md"
          aria-label="Unidade"
          value={unit}
          onChange={(e) => {
            setUnit(e.target.value)
            setResident("")
            setMessage("")
          }}
        >
          <option value="">Selecione uma unidade</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              {[u.block, u.number].filter(Boolean).join(" · ")}
            </option>
          ))}
        </select>
        <select
          disabled={busy || !unit}
          className="max-w-full border bg-background p-2 rounded-md"
          aria-label="Morador"
          value={resident}
          onChange={(e) => setResident(e.target.value)}
        >
          <option value="">Selecione um morador</option>
          {people
            .filter((p) => !selected?.residents.some((r) => r.user.id === p.id))
            .map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.email}
              </option>
            ))}
        </select>
        <Button disabled={busy || !resident || !unit} onClick={() => save()}>
          Vincular morador
        </Button>
      </div>
      <p role="status">{message}</p>
      {selected?.residents.map((r) => (
        <div key={r.id} className="flex justify-between gap-2 border-t pt-3 items-center">
          {r.user.name}
          <Button disabled={busy} variant="outline" onClick={() => save(r.id)}>
            Desvincular
          </Button>
        </div>
      ))}
      {selected && !selected.residents.length && <p>Sem moradores vinculados.</p>}
    </Card>
  )
}
