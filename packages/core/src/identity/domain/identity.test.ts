import { describe, expect, it } from 'vitest'
import { canChangePassword, isAccountDeletionConfirmed } from './account'
import { changePasswordSchema, getPasswordChecks, isStrongPassword } from './password'

describe('password rules', () => {
  it('reports each rule separately', () => {
    expect(getPasswordChecks('abc')).toEqual({ length: false, letter: true, number: false })
    expect(getPasswordChecks('12345678')).toEqual({ length: true, letter: false, number: true })
  })

  it('requires 8+ characters with letters and numbers, accents included', () => {
    expect(isStrongPassword('cuyfrito2026')).toBe(true)
    expect(isStrongPassword('ñandú1234')).toBe(true)
    expect(isStrongPassword('sololetras')).toBe(false)
    expect(isStrongPassword('abc123')).toBe(false)
  })
})

describe('changePasswordSchema', () => {
  const valid = { currentPassword: 'anterior123', newPassword: 'nueva2026', confirmPassword: 'nueva2026' }

  function errorFor(values: Partial<typeof valid>, field: string) {
    const result = changePasswordSchema.safeParse({ ...valid, ...values })
    return result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === field)?.message
  }

  it('accepts a valid change', () => {
    expect(changePasswordSchema.safeParse(valid).success).toBe(true)
  })

  it('requires the current password', () => {
    expect(errorFor({ currentPassword: '' }, 'currentPassword')).toBe('Ingresa tu contraseña actual')
  })

  it('rejects a weak new password', () => {
    expect(errorFor({ newPassword: 'corta1', confirmPassword: 'corta1' }, 'newPassword')).toBe(
      'Usa al menos 8 caracteres, con letras y números',
    )
  })

  it('rejects reusing the current password', () => {
    expect(errorFor({ newPassword: 'anterior123', confirmPassword: 'anterior123' }, 'newPassword')).toBe(
      'Debe ser distinta a tu contraseña actual',
    )
  })

  it('requires the confirmation to match', () => {
    expect(errorFor({ confirmPassword: 'otra2026x' }, 'confirmPassword')).toBe('Las contraseñas no coinciden')
  })
})

describe('account', () => {
  it('only lets password accounts change their password', () => {
    expect(canChangePassword({ provider: 'password' })).toBe(true)
    expect(canChangePassword({ provider: 'google' })).toBe(false)
  })

  it('confirms deletion only with the exact word, ignoring case and spaces', () => {
    expect(isAccountDeletionConfirmed('  eliminar ')).toBe(true)
    expect(isAccountDeletionConfirmed('ELIMINA')).toBe(false)
    expect(isAccountDeletionConfirmed('')).toBe(false)
  })
})
