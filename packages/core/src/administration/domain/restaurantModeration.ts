import { z } from 'zod'
import type { DateKey } from '../../shared-kernel/calendarDate'

export type RestaurantAccountStatus = 'active' | 'suspended'

export type RestaurantStatusFilter = 'all' | RestaurantAccountStatus

export type RestaurantOwner = {
  fullName: string
  email: string
  phone: string
}

export type RestaurantSuspension = {
  reason: string
  suspendedOn: DateKey
}

export type ManagedRestaurant = {
  id: string
  name: string
  slug: string
  citySlug: string
  cityName: string
  address: string
  whatsapp: string
  registeredOn: DateKey
  owner: RestaurantOwner
  suspension: RestaurantSuspension | null
}

export type RestaurantSearch = {
  query: string
  status: RestaurantStatusFilter
}

export const SUSPENSION_REASON_MIN_LENGTH = 10

export const SUSPENSION_REASON_MAX_LENGTH = 300

export const suspensionReasonSchema = z
  .string()
  .trim()
  .min(1, 'Escribe el motivo de la suspensión')
  .min(SUSPENSION_REASON_MIN_LENGTH, `Explica el motivo en al menos ${SUSPENSION_REASON_MIN_LENGTH} caracteres`)
  .max(SUSPENSION_REASON_MAX_LENGTH, `Máximo ${SUSPENSION_REASON_MAX_LENGTH} caracteres`)

export const suspendRestaurantFormSchema = z.object({ reason: suspensionReasonSchema })

export type SuspendRestaurantFormValues = z.infer<typeof suspendRestaurantFormSchema>

export function getRestaurantAccountStatus(restaurant: Pick<ManagedRestaurant, 'suspension'>): RestaurantAccountStatus {
  return restaurant.suspension ? 'suspended' : 'active'
}

function normalizeForSearch(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-PE').trim()
}

function matchesQuery(restaurant: ManagedRestaurant, query: string): boolean {
  const normalizedQuery = normalizeForSearch(query)
  if (!normalizedQuery) return true
  return [restaurant.name, restaurant.owner.fullName, restaurant.owner.email].some((field) =>
    normalizeForSearch(field).includes(normalizedQuery),
  )
}

export function searchRestaurants(restaurants: ManagedRestaurant[], search: RestaurantSearch): ManagedRestaurant[] {
  return restaurants
    .filter((restaurant) => search.status === 'all' || getRestaurantAccountStatus(restaurant) === search.status)
    .filter((restaurant) => matchesQuery(restaurant, search.query))
    .sort((a, b) => b.registeredOn.localeCompare(a.registeredOn) || a.name.localeCompare(b.name, 'es-PE'))
}

export function countRestaurantsByStatus(restaurants: ManagedRestaurant[]): Record<RestaurantStatusFilter, number> {
  const suspended = restaurants.filter((restaurant) => getRestaurantAccountStatus(restaurant) === 'suspended').length
  return { all: restaurants.length, active: restaurants.length - suspended, suspended }
}

export function suspendRestaurant(restaurant: ManagedRestaurant, reason: string, today: DateKey): ManagedRestaurant {
  return { ...restaurant, suspension: { reason: suspensionReasonSchema.parse(reason), suspendedOn: today } }
}

export function reactivateRestaurant(restaurant: ManagedRestaurant): ManagedRestaurant {
  return { ...restaurant, suspension: null }
}
