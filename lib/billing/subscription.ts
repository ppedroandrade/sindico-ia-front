// Visão administrativa da assinatura do condomínio, separada das taxas do morador.
export interface Subscription {
  condominiumId: string
  planId: string
  status: "active" | "past_due" | "cancelled"
  amountInCents: number
  currency: string
  nextBillingDate: string | null
}
