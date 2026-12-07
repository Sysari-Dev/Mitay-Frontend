import { describe, expect, it } from 'vitest'
import {
  getStepOfField,
  REGISTER_STEP_FIELDS,
  registerSchema,
  toRestaurantRegistrationRequest,
  type RegisterFormInput,
} from './registration'

const valid: RegisterFormInput = {
  ruc: '20601234565',
  businessName: 'Inversiones Gastronómicas Doña Juana S.A.C.',
  tradeName: 'Picantería Doña Juana',
  regionId: 'region-03',
  provinceId: 'province-0301',
  districtId: 'district-030101',
  addressLine: 'Jr. Arequipa 123, frente al mercado',
  whatsappPhone: '987 654 321',
  ownerFullName: 'Rosa Quispe Huamán',
  ownerPhone: '+51 987654321',
  email: 'Rosa.Quispe@Gmail.com',
  password: 'cuyfrito2026',
  acceptsTerms: true,
}

function errorFor(values: Partial<RegisterFormInput>, field: keyof RegisterFormInput) {
  const result = registerSchema.safeParse({ ...valid, ...values })
  return result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === field)?.message
}

describe('registerSchema', () => {
  it('accepts a complete registration and normalizes phones and email', () => {
    const result = registerSchema.parse(valid)
    expect(result.whatsappPhone).toBe('987654321')
    expect(result.ownerPhone).toBe('987654321')
    expect(result.email).toBe('rosa.quispe@gmail.com')
  })

  it('validates the restaurant step', () => {
    expect(errorFor({ ruc: '20601234560' }, 'ruc')).toBe('Este RUC no es válido. Revisa los dígitos')
    expect(errorFor({ regionId: '' }, 'regionId')).toBe('Elige la región')
    expect(errorFor({ provinceId: '' }, 'provinceId')).toBe('Elige la provincia')
    expect(errorFor({ districtId: '' }, 'districtId')).toBe('Elige el distrito')
    expect(errorFor({ addressLine: '' }, 'addressLine')).toBe('Ingresa la dirección')
  })

  it('validates the account step', () => {
    expect(errorFor({ ownerPhone: '12345' }, 'ownerPhone')).toBe('Debe ser un celular de 9 dígitos que empiece con 9')
    expect(errorFor({ password: 'corta1' }, 'password')).toBe('Usa al menos 8 caracteres, con letras y números')
    expect(errorFor({ acceptsTerms: false }, 'acceptsTerms')).toBe(
      'Acepta los términos y la política de privacidad para continuar',
    )
  })

  it('splits every field into exactly one step', () => {
    const stepFields = Object.values(REGISTER_STEP_FIELDS).flat()
    expect(new Set(stepFields).size).toBe(stepFields.length)
    expect([...stepFields].sort()).toEqual(Object.keys(valid).sort())
  })

  it('finds the step that holds a field', () => {
    expect(getStepOfField('ruc')).toBe('restaurant')
    expect(getStepOfField('email')).toBe('account')
  })
})

describe('toRestaurantRegistrationRequest', () => {
  it('builds the backend payload with the restaurant and its owner', () => {
    expect(toRestaurantRegistrationRequest(registerSchema.parse(valid))).toEqual({
      restaurant: {
        ruc: '20601234565',
        businessName: 'Inversiones Gastronómicas Doña Juana S.A.C.',
        tradeName: 'Picantería Doña Juana',
        districtId: 'district-030101',
        addressLine: 'Jr. Arequipa 123, frente al mercado',
        whatsappPhone: '987654321',
      },
      owner: {
        fullName: 'Rosa Quispe Huamán',
        phone: '987654321',
        email: 'rosa.quispe@gmail.com',
        password: 'cuyfrito2026',
        acceptsTerms: true,
      },
    })
  })
})
