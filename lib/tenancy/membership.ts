import type { UserRole } from "../api"

// Projeção de um vínculo autorizado pela API. O cliente nunca concede acesso.
export interface Membership {
  condominiumId: string
  displayName: string
  role: UserRole
}
