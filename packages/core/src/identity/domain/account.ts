import type { PlanId } from '../../shared-kernel/plan'

export type AuthProvider = 'password' | 'google'

export type Account = {
  fullName: string
  email: string
  provider: AuthProvider
  plan: PlanId
}

export const ACCOUNT_DELETION_CONFIRMATION_WORD = 'ELIMINAR'

export function canChangePassword(account: Pick<Account, 'provider'>): boolean {
  return account.provider === 'password'
}

export function isAccountDeletionConfirmed(typedText: string): boolean {
  return typedText.trim().toLocaleUpperCase('es-PE') === ACCOUNT_DELETION_CONFIRMATION_WORD
}
