import { describe, expect, it } from 'vitest'
import {
  countAccountsByStatus,
  getAccountStatus,
  matchesSearchText,
  matchesStatusFilter,
  reactivateAccount,
  suspendAccount,
  suspensionReasonSchema,
} from './accountSuspension'

const active = { id: 'active', suspension: null }
const suspended = { id: 'suspended', suspension: { reason: 'Mensajes ofensivos a restaurantes', suspendedOn: '2026-12-01' } }

describe('getAccountStatus', () => {
  it('is active without a suspension and suspended with one', () => {
    expect(getAccountStatus(active)).toBe('active')
    expect(getAccountStatus(suspended)).toBe('suspended')
  })

  it('matches the status filter', () => {
    expect(matchesStatusFilter(suspended, 'all')).toBe(true)
    expect(matchesStatusFilter(suspended, 'active')).toBe(false)
  })

  it('counts every status', () => {
    expect(countAccountsByStatus([active, suspended, active])).toEqual({ all: 3, active: 2, suspended: 1 })
  })
})

describe('suspensionReasonSchema', () => {
  it('rejects an empty or too short reason', () => {
    expect(suspensionReasonSchema.safeParse('   ').success).toBe(false)
    expect(suspensionReasonSchema.safeParse('Spam').success).toBe(false)
  })

  it('accepts and trims a clear reason', () => {
    expect(suspensionReasonSchema.parse('  Fotos de otro restaurante  ')).toBe('Fotos de otro restaurante')
  })
})

describe('suspendAccount and reactivateAccount', () => {
  it('suspends with the trimmed reason and date, keeping the other fields', () => {
    const result = suspendAccount(active, ' Datos de contacto falsos ', '2026-12-07')
    expect(result).toEqual({ id: 'active', suspension: { reason: 'Datos de contacto falsos', suspendedOn: '2026-12-07' } })
    expect(active.suspension).toBeNull()
  })

  it('throws when the reason is invalid', () => {
    expect(() => suspendAccount(active, 'corto', '2026-12-07')).toThrow()
  })

  it('reactivates by clearing the suspension', () => {
    expect(getAccountStatus(reactivateAccount(suspended))).toBe('active')
  })
})

describe('matchesSearchText', () => {
  it('ignores accents and case and accepts an empty query', () => {
    expect(matchesSearchText(['Pollería El Leñador'], 'LENADOR')).toBe(true)
    expect(matchesSearchText(['Ana'], '  ')).toBe(true)
    expect(matchesSearchText(['Ana'], 'rosa')).toBe(false)
  })
})
