export function appointmentLink(number?: string) {
  const digits = number?.replace(/[+()\s-]/g, "")
  if (!digits || !/^[1-9]\d{7,14}$/.test(digits)) return null
  const message = "Olá! Gostaria de agendar uma demonstração do Síndico IA para o meu condomínio."
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
