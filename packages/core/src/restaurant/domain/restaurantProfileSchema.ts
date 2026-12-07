import { z } from 'zod'
import {
  addressSchema,
  optionalPhoneSchema,
  optionalTextSchema,
  peruvianMobileSchema,
  requiredTextSchema,
  rucSchema,
} from '../../shared-kernel/validation'
import { serviceAreaSelectionSchema } from '../../shared-kernel/serviceArea'

export const RESTAURANT_SLOGAN_MAX_LENGTH = 255

export const restaurantProfileSchema = z.object({
  tradeName: requiredTextSchema({ requiredMessage: 'Ingresa el nombre comercial', min: 2, max: 150 }),
  businessName: requiredTextSchema({ requiredMessage: 'Ingresa la razón social', min: 3, max: 200 }),
  ruc: rucSchema,
  slogan: optionalTextSchema({ max: RESTAURANT_SLOGAN_MAX_LENGTH }),
  whatsappPhone: peruvianMobileSchema,
  contactPhone: optionalPhoneSchema,
  ...serviceAreaSelectionSchema.shape,
  addressLine: addressSchema,
})

export type RestaurantProfileFormInput = z.input<typeof restaurantProfileSchema>
export type RestaurantProfileFormValues = z.output<typeof restaurantProfileSchema>
