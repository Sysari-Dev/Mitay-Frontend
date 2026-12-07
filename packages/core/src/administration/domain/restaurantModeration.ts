import type { DateKey } from '../../shared-kernel/calendarDate'
import { matchesSearchText, matchesStatusFilter, type AccountStatusFilter, type AccountSuspension } from './accountSuspension'

export type RestaurantOwner = {
  fullName: string
  email: string
  phone: string
}

export type ManagedRestaurant = {
  id: string
  name: string
  districtName: string
  address: string
  whatsapp: string
  registeredOn: DateKey
  owner: RestaurantOwner
  suspension: AccountSuspension | null
}

export type RestaurantSearch = {
  query: string
  status: AccountStatusFilter
}

export function searchRestaurants(restaurants: ManagedRestaurant[], search: RestaurantSearch): ManagedRestaurant[] {
  return restaurants
    .filter((restaurant) => matchesStatusFilter(restaurant, search.status))
    .filter((restaurant) =>
      matchesSearchText([restaurant.name, restaurant.owner.fullName, restaurant.owner.email], search.query),
    )
    .sort((a, b) => b.registeredOn.localeCompare(a.registeredOn) || a.name.localeCompare(b.name, 'es-PE'))
}
