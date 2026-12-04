import { describe, expect, it } from 'vitest'
import { emailVerificationSchema, readVerificationEmail } from './emailVerification'

function codeError(code: string) {
  const result = emailVerificationSchema.safeParse({ code })
  return result.success ? undefined : result.error.issues[0]?.message
}

describe('emailVerificationSchema', () => {
  it('accepts a six digit code', () => {
    expect(emailVerificationSchema.parse({ code: ' 123456 ' }).code).toBe('123456')
  })

  it('rejects empty, non numeric and wrong length codes', () => {
    expect(codeError('')).toBe('Ingresa el código que te enviamos')
    expect(codeError('12a456')).toBe('El código solo lleva números')
    expect(codeError('12345')).toBe('El código tiene 6 dígitos')
  })
})

describe('readVerificationEmail', () => {
  it('returns a normalized email or null', () => {
    expect(readVerificationEmail('Rosa@DonaJuana.pe')).toBe('rosa@donajuana.pe')
    expect(readVerificationEmail('no-es-correo')).toBeNull()
    expect(readVerificationEmail(null)).toBeNull()
  })
})
