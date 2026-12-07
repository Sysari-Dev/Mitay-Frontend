import { z } from 'zod'
import type { City } from '../../shared-kernel/city'
import { citySlugSchema } from '../../shared-kernel/citySlug'
import { latitudeSchema, longitudeSchema, requiredTextSchema } from '../../shared-kernel/validation'

export type ManagedCity = City & {
  isActive: boolean
  restaurantCount: number
}

export type CityCounts = {
  all: number
  active: number
  inactive: number
}

export const CITY_NAME_MAX_LENGTH = 60

export function createCityFormSchema(takenSlugs: readonly string[]) {
  return z.object({
    name: requiredTextSchema({ requiredMessage: 'Escribe el nombre de la ciudad', min: 2, max: CITY_NAME_MAX_LENGTH }),
    slug: citySlugSchema.refine((slug) => !takenSlugs.includes(slug), 'Ya hay otra ciudad con esta dirección web'),
    latitude: latitudeSchema,
    longitude: longitudeSchema,
    isActive: z.boolean(),
  })
}

export type CityFormValues = z.infer<ReturnType<typeof createCityFormSchema>>

export function getTakenCitySlugs(cities: readonly ManagedCity[], exceptCityId?: string): string[] {
  return cities.filter((city) => city.id !== exceptCityId).map((city) => city.slug)
}

export function sortCities(cities: readonly ManagedCity[]): ManagedCity[] {
  return [...cities].sort(
    (a, b) => Number(b.isActive) - Number(a.isActive) || a.name.localeCompare(b.name, 'es-PE'),
  )
}

export function countCitiesByStatus(cities: readonly ManagedCity[]): CityCounts {
  const active = cities.filter((city) => city.isActive).length
  return { all: cities.length, active, inactive: cities.length - active }
}

export function needsDeactivationConfirmation(city: Pick<ManagedCity, 'isActive' | 'restaurantCount'>, nextIsActive: boolean): boolean {
  return city.isActive && !nextIsActive && city.restaurantCount > 0
}

export function toCityFormValues(city: ManagedCity): CityFormValues {
  return { name: city.name, slug: city.slug, latitude: city.center.lat, longitude: city.center.lng, isActive: city.isActive }
}

export function applyCityForm(city: ManagedCity, values: CityFormValues): ManagedCity {
  return {
    ...city,
    name: values.name,
    slug: values.slug,
    center: { lat: values.latitude, lng: values.longitude },
    isActive: values.isActive,
  }
}
