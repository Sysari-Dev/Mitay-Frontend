import { z } from 'zod'

export type PasswordRuleId = 'length' | 'letter' | 'number'

export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MAX_LENGTH = 72

const LETTER_PATTERN = /\p{L}/u
const NUMBER_PATTERN = /\d/

export function getPasswordChecks(password: string): Record<PasswordRuleId, boolean> {
  return {
    length: password.length >= PASSWORD_MIN_LENGTH,
    letter: LETTER_PATTERN.test(password),
    number: NUMBER_PATTERN.test(password),
  }
}

export function isStrongPassword(password: string): boolean {
  return Object.values(getPasswordChecks(password)).every(Boolean)
}

export const newPasswordSchema = z
  .string()
  .min(1, 'Ingresa la nueva contraseña')
  .max(PASSWORD_MAX_LENGTH, `Máximo ${PASSWORD_MAX_LENGTH} caracteres`)
  .refine(isStrongPassword, `Usa al menos ${PASSWORD_MIN_LENGTH} caracteres, con letras y números`)

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Ingresa tu contraseña actual'),
    newPassword: newPasswordSchema,
    confirmPassword: z.string().min(1, 'Repite la nueva contraseña'),
  })
  .superRefine((values, context) => {
    if (values.newPassword && values.newPassword === values.currentPassword) {
      context.addIssue({ code: 'custom', path: ['newPassword'], message: 'Debe ser distinta a tu contraseña actual' })
    }
    if (values.confirmPassword && values.confirmPassword !== values.newPassword) {
      context.addIssue({ code: 'custom', path: ['confirmPassword'], message: 'Las contraseñas no coinciden' })
    }
  })

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>
