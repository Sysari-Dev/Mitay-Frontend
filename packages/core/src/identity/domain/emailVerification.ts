import { z } from 'zod'
import { emailSchema } from '../../shared-kernel/validation'

export const VERIFICATION_CODE_LENGTH = 6

export const VERIFICATION_RESEND_COOLDOWN_SECONDS = 60

export const emailVerificationSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, 'Ingresa el código que te enviamos')
    .regex(/^\d+$/, 'El código solo lleva números')
    .length(VERIFICATION_CODE_LENGTH, `El código tiene ${VERIFICATION_CODE_LENGTH} dígitos`),
})

export type EmailVerificationFormInput = z.input<typeof emailVerificationSchema>

export type EmailVerificationFormValues = z.output<typeof emailVerificationSchema>

export type EmailVerificationRequest = {
  email: string
  code: string
}

export type EmailVerificationErrorCode = 'INVALID_CODE' | 'CODE_EXPIRED'

export function readVerificationEmail(value: string | null): string | null {
  const result = emailSchema.safeParse(value ?? '')
  return result.success ? result.data : null
}
