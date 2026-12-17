import { expect, it } from "vitest"
import { appointmentLink } from "./appointment"

it("abre uma conversa com a mensagem pronta para o visitante revisar", () => {
  const url = new URL(appointmentLink("+55 (11) 90000-0000")!)
  expect(url.host).toBe("wa.me")
  expect(url.pathname).toBe("/5511900000000")
  expect(url.searchParams.get("text")).toContain("agendar uma demonstração")
})

it("omite o contato se a configuração estiver ausente ou incorreta", () => {
  expect(appointmentLink()).toBeNull()
  expect(appointmentLink("123")).toBeNull()
})
