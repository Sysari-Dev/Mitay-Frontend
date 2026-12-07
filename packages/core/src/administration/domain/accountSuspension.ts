import { z } from 'zod'
import type { DateKey } from '../../shared-kernel/calendarDate'

export type AccountStatus = 'active' | 'suspended'

export type AccountStatusFilter = 'all' | AccountStatus

export type AccountSuspension = {
  reason: string
  suspendedOn: DateKey
}

export type SuspendableAccount = {
  suspension: AccountSuspension | null
}

export const SUSPENSION_REASON_MIN_LENGTH = 10

export const SUSPENSION_REASON_MAX_LENGTH = 300

export const suspensionReasonSchema = z
  .string()
  .trim()
  .min(1, 'Escribe el motivo de la suspensión')
  .min(SUSPENSION_REASON_MIN_LENGTH, `Explica el motivo en al menos ${SUSPENSION_REASON_MIN_LENGTH} caracteres`)
  .max(SUSPENSION_REASON_MAX_LENGTH, `Máximo ${SUSPENSION_REASON_MAX_LENGTH} caracteres`)

export const suspendAccountFormSchema = z.object({ reason: suspensionReasonSchema })

export type SuspendAccountFormValues = z.infer<typeof suspendAccountFormSchema>

export function getAccountStatus(account: SuspendableAccount): AccountStatus {
  return account.suspension ? 'suspended' : 'active'
}

export function matchesStatusFilter(account: SuspendableAccount, filter: AccountStatusFilter): boolean {
  return filter === 'all' || getAccountStatus(account) === filter
}

export function countAccountsByStatus(accounts: SuspendableAccount[]): Record<AccountStatusFilter, number> {
  const suspended = accounts.filter((account) => getAccountStatus(account) === 'suspended').length
  return { all: accounts.length, active: accounts.length - suspended, suspended }
}

export function suspendAccount<T extends SuspendableAccount>(account: T, reason: string, today: DateKey): T {
  return { ...account, suspension: { reason: suspensionReasonSchema.parse(reason), suspendedOn: today } }
}

export function reactivateAccount<T extends SuspendableAccount>(account: T): T {
  return { ...account, suspension: null }
}

function normalizeForSearch(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-PE').trim()
}

export function matchesSearchText(fields: string[], query: string): boolean {
  const normalizedQuery = normalizeForSearch(query)
  if (!normalizedQuery) return true
  return fields.some((field) => normalizeForSearch(field).includes(normalizedQuery))
}
