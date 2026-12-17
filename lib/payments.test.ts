import { expect, it } from "vitest"
import { canSettle, paymentReport, validAmount } from "./payments"

it("atualiza saldo e inadimplência após baixa, sem somar vencidos duas vezes", () => {
  const now = new Date("2027-01-03")
  const bill = { id: "a", userId: "1", amount: 0.1, dueDate: "2027-01-01", type: "taxa", status: "pending", createdAt: "2026-12-01" }
  const other = { ...bill, id: "b", amount: 0.2, dueDate: "2027-01-04" }
  expect(paymentReport([bill, other], now)).toEqual({
    summary: { total: 0.3, paid: 0, pending: 0.3, overdue: 0.1 }, defaulters: [bill],
  })
  expect(paymentReport([{ ...bill, status: "paid" }, other], now)).toEqual({
    summary: { total: 0.3, paid: 0.1, pending: 0.2, overdue: 0 }, defaulters: [],
  })
})

it("aceita centavos e rejeita valores inválidos", () => {
  for (const input of ["", "0", "-2", "1.234", "Infinity", "1e5"]) expect(validAmount(input)).toBe(false)
  for (const input of ["0.01", "29.90", "135", "10,50"]) expect(validAmount(input)).toBe(true)
})

it("permite somente a primeira baixa pelo administrador", () => {
  expect(canSettle("morador", {status:"pending"})).toBe(false)
  expect(canSettle("limpeza", {status:"pending"})).toBe(false)
  expect(canSettle("admin", {status:"overdue"})).toBe(true)
  expect(canSettle("admin", {status:"paid"})).toBe(false)
})
