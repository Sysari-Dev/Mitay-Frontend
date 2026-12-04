import { z } from 'zod'
import { emailSchema } from '../../shared-kernel/validation'
import { PASSWORD_MAX_LENGTH } from './password'

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, 'Ingresa tu contraseña')
    .max(PASSWORD_MAX_LENGTH, `Máximo ${PASSWORD_MAX_LENGTH} caracteres`),
})

export type LoginFormInput = z.input<typeof loginSchema>

export type Credentials = z.output<typeof loginSchema>
