import { z } from 'zod'
import { distanceKm, type GeoPoint } from '../../shared-kernel/geo'
import { latitudeSchema, longitudeSchema } from '../../shared-kernel/validation'

export const DELIVERY_RADIUS_MIN_KM = 0.5
export const DELIVERY_RADIUS_MAX_KM = 20
export const DELIVERY_RADIUS_STEP_KM = 0.5
export const DEFAULT_DELIVERY_RADIUS_KM = 5

export function isWithinDeliveryRadius(origin: GeoPoint, radiusKm: number, destination: GeoPoint): boolean {
  return distanceKm(origin, destination) <= radiusKm
}

export const restaurantCoverageSchema = z.object({
  latitude: latitudeSchema,
  longitude: longitudeSchema,
  maxDeliveryRadiusKm: z
    .number()
    .min(DELIVERY_RADIUS_MIN_KM, `El radio mínimo es ${DELIVERY_RADIUS_MIN_KM} km`)
    .max(DELIVERY_RADIUS_MAX_KM, `El radio máximo es ${DELIVERY_RADIUS_MAX_KM} km`),
})

export type RestaurantCoverageFormValues = z.infer<typeof restaurantCoverageSchema>
