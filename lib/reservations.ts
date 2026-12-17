import type { Reservation } from "./api"
import { combineLocalDateAndTimeToISO, localDateOnlyToISO, toLocalTimeInputValue } from "./date"

export function moveReservation(form: Partial<Reservation>, day: string) {
  if (!day) return form
  return {
    ...form,
    date: localDateOnlyToISO(day),
    startTime: form.startTime && combineLocalDateAndTimeToISO(day, toLocalTimeInputValue(form.startTime)),
    endTime: form.endTime && combineLocalDateAndTimeToISO(day, toLocalTimeInputValue(form.endTime)),
  }
}

export function guestError(value: string, capacity?: number) {
  const guests = Number(value)
  if (!Number.isInteger(guests) || guests < 1) return "Informe um número inteiro de convidados (mínimo 1)."
  if (capacity !== undefined && guests > capacity) return `A capacidade desta área é de ${capacity} pessoas.`
}
