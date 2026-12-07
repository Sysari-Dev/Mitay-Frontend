import { z } from 'zod'
import { restaurantProfileSchema } from '../../restaurant/domain/restaurantProfileSchema'
import { emailSchema, peruvianMobileSchema, personNameSchema } from '../../shared-kernel/validation'
import { isStrongPassword, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from './password'

export const registerRestaurantStepSchema = z.object({
  ruc: restaurantProfileSchema.shape.ruc,
  businessName: restaurantProfileSchema.shape.businessName,
  tradeName: restaurantProfileSchema.shape.tradeName,
  regionId: restaurantProfileSchema.shape.regionId,
  provinceId: restaurantProfileSchema.shape.provinceId,
  districtId: restaurantProfileSchema.shape.districtId,
  addressLine: restaurantProfileSchema.shape.addressLine,
  whatsappPhone: peruvianMobileSchema,
})

export const registerAccountStepSchema = z.object({
  ownerFullName: personNameSchema,
  ownerPhone: peruvianMobileSchema,
  email: emailSchema,
  password: z
    .string()
    .min(1, 'Crea una contraseña')
    .max(PASSWORD_MAX_LENGTH, `Máximo ${PASSWORD_MAX_LENGTH} caracteres`)
    .refine(isStrongPassword, `Usa al menos ${PASSWORD_MIN_LENGTH} caracteres, con letras y números`),
  acceptsTerms: z.boolean().refine(Boolean, 'Acepta los términos y la política de privacidad para continuar'),
})

export const registerSchema = registerRestaurantStepSchema.extend(registerAccountStepSchema.shape)

export type RegisterFormInput = z.input<typeof registerSchema>

export type RegisterFormValues = z.output<typeof registerSchema>

export const REGISTER_STEPS = ['restaurant', 'account'] as const

export type RegisterStepId = (typeof REGISTER_STEPS)[number]

export const REGISTER_STEP_FIELDS: Record<RegisterStepId, readonly (keyof RegisterFormInput)[]> = {
  restaurant: Object.keys(registerRestaurantStepSchema.shape) as (keyof RegisterFormInput)[],
  account: Object.keys(registerAccountStepSchema.shape) as (keyof RegisterFormInput)[],
}

export type RestaurantRegistrationRequest = {
  restaurant: {
    ruc: string
    businessName: string
    tradeName: string
    districtId: string
    addressLine: string
    whatsappPhone: string
  }
  owner: {
    fullName: string
    phone: string
    email: string
    password: string
    acceptsTerms: true
  }
}

export type RestaurantRegistrationResult = {
  email: string
  verificationRequired: boolean
}

export type RegistrationConflictCode = 'RUC_TAKEN' | 'EMAIL_TAKEN'

export const REGISTRATION_CONFLICT_FIELD: Record<RegistrationConflictCode, keyof RegisterFormInput> = {
  RUC_TAKEN: 'ruc',
  EMAIL_TAKEN: 'email',
}

export function getStepOfField(field: keyof RegisterFormInput): RegisterStepId {
  return REGISTER_STEPS.find((step) => REGISTER_STEP_FIELDS[step].includes(field)) ?? 'restaurant'
}

export function toRestaurantRegistrationRequest(values: RegisterFormValues): RestaurantRegistrationRequest {
  return {
    restaurant: {
      ruc: values.ruc,
      businessName: values.businessName,
      tradeName: values.tradeName,
      districtId: values.districtId,
      addressLine: values.addressLine,
      whatsappPhone: values.whatsappPhone,
    },
    owner: {
      fullName: values.ownerFullName,
      phone: values.ownerPhone,
      email: values.email,
      password: values.password,
      acceptsTerms: true,
    },
  }
}
