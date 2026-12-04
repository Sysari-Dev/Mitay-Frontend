import { describe, expect, it } from 'vitest'
import { loginSchema } from './credentials'

function errorFor(values: { email: string; password: string }, field: 'email' | 'password') {
  const result = loginSchema.safeParse(values)
  return result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === field)?.message
}

describe('loginSchema', () => {
  it('accepts valid credentials and normalizes the email', () => {
    expect(loginSchema.parse({ email: '  Rosa.Quispe@Gmail.com ', password: 'x' })).toEqual({
      email: 'rosa.quispe@gmail.com',
      password: 'x',
    })
  })

  it('requires the email and a valid format', () => {
    expect(errorFor({ email: '', password: 'clave' }, 'email')).toBe('Ingresa un correo')
    expect(errorFor({ email: 'rosa@', password: 'clave' }, 'email')).toBe(
      'Ingresa un correo válido, por ejemplo nombre@correo.com',
    )
  })

  it('requires a password without enforcing strength on login', () => {
    expect(errorFor({ email: 'rosa@gmail.com', password: '' }, 'password')).toBe('Ingresa tu contraseña')
    expect(loginSchema.safeParse({ email: 'rosa@gmail.com', password: 'corta' }).success).toBe(true)
  })
})
