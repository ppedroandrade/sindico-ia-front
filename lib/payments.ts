import type { Payment } from "./api"

export function validAmount(input: string) {
  return /^\d+(?:[.,]\d{1,2})?$/.test(input) &&
    Number.isSafeInteger(Math.round(Number(input.replace(",", ".")) * 100)) &&
    Number(input.replace(",", ".")) > 0
}

// Deriva os cartões e a lista do mesmo conjunto depois de cada alteração.
export function paymentReport(payments: Payment[], now = new Date()) {
  let paid = 0
  let pending = 0
  let overdue = 0
  const defaulters: Payment[] = []
  for (const payment of payments) {
    const cents = Math.round(payment.amount * 100)
    if (payment.status === "paid") {
      paid += cents
      continue
    }
    pending += cents
    if (isPastDue(payment, now)) {
      overdue += cents
      defaulters.push(payment)
    }
  }
  return {
    summary: { total: (paid + pending) / 100, paid: paid / 100, pending: pending / 100, overdue: overdue / 100 },
    defaulters,
  }
}

export function canSettle(role: string, payment: Pick<Payment, "status">) {
  return role === "admin" && payment.status !== "paid"
}

export function isPastDue(payment: Payment, now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(now)
  return payment.status !== "paid" && payment.dueDate.slice(0, 10) < today
}
