import { expect, it } from "vitest"
import { guestError, moveReservation } from "./reservations"
import { combineLocalDateAndTimeToISO, toLocalDateInputValue, toLocalTimeInputValue } from "./date"

it("move início e fim juntos sem perder os horários locais", () => {
  const result = moveReservation({
    startTime: combineLocalDateAndTimeToISO("2026-12-31", "18:30"),
    endTime: combineLocalDateAndTimeToISO("2026-12-31", "21:00"),
  }, "2027-01-02")
  for (const iso of [result.date, result.startTime, result.endTime]) {
    expect(toLocalDateInputValue(iso!)).toEqual("2027-01-02")
  }
  expect(toLocalTimeInputValue(result.startTime!)).toEqual("18:30")
  expect(toLocalTimeInputValue(result.endTime!)).toEqual("21:00")
})

it("valida a lotação sem truncar frações", () => {
  for (const count of ["", "1.2", "0", "8", "-1"]) expect(guestError(count, 7)).toBeTruthy()
  expect(guestError("7", 7)).toBeUndefined()
})
