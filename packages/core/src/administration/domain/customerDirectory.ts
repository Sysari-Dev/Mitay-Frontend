import { daysBetween, type DateKey } from '../../shared-kernel/calendarDate'
import {
  getAccountStatus,
  matchesSearchText,
  matchesStatusFilter,
  type AccountStatusFilter,
  type AccountSuspension,
} from './accountSuspension'

export const CUSTOMER_SIGN_IN_METHODS = ['google', 'email'] as const

export type CustomerSignInMethod = (typeof CUSTOMER_SIGN_IN_METHODS)[number]

export type ManagedCustomer = {
  id: string
  fullName: string
  email: string
  signInMethod: CustomerSignInMethod
  districtName: string | null
  registeredOn: DateKey
  lastActiveOn: DateKey
  orderIntentCount: number
  suspension: AccountSuspension | null
}

export type CustomerSearch = {
  query: string
  status: AccountStatusFilter
}

export type CustomerDistrictCount = {
  districtName: string | null
  count: number
}

export type CustomerStats = {
  total: number
  newInWindow: number
  activeInWindow: number
  suspended: number
  signInMethods: { method: CustomerSignInMethod; count: number }[]
  topDistricts: CustomerDistrictCount[]
  otherDistrictsCount: number
}

export const CUSTOMER_STATS_WINDOW_DAYS = 30

export const CUSTOMER_TOP_DISTRICTS = 5

const isWithinWindow = (date: DateKey, today: DateKey) => {
  const elapsed = daysBetween(date, today)
  return elapsed >= 0 && elapsed < CUSTOMER_STATS_WINDOW_DAYS
}

export function searchCustomers(customers: ManagedCustomer[], search: CustomerSearch): ManagedCustomer[] {
  return customers
    .filter((customer) => matchesStatusFilter(customer, search.status))
    .filter((customer) => matchesSearchText([customer.fullName, customer.email], search.query))
    .sort((a, b) => b.registeredOn.localeCompare(a.registeredOn) || a.fullName.localeCompare(b.fullName, 'es-PE'))
}

function countByDistrict(customers: ManagedCustomer[]): CustomerDistrictCount[] {
  const counts = new Map<string | null, number>()
  for (const customer of customers) counts.set(customer.districtName, (counts.get(customer.districtName) ?? 0) + 1)
  return [...counts]
    .map(([districtName, count]) => ({ districtName, count }))
    .sort((a, b) => {
      if (a.districtName === null || b.districtName === null) return a.districtName === null ? 1 : -1
      return b.count - a.count || a.districtName.localeCompare(b.districtName, 'es-PE')
    })
}

export function summarizeCustomers(customers: ManagedCustomer[], today: DateKey): CustomerStats {
  const districts = countByDistrict(customers)
  const shownCount = districts.length <= CUSTOMER_TOP_DISTRICTS + 1 ? districts.length : CUSTOMER_TOP_DISTRICTS
  const topDistricts = districts.slice(0, shownCount)
  return {
    total: customers.length,
    newInWindow: customers.filter((customer) => isWithinWindow(customer.registeredOn, today)).length,
    activeInWindow: customers.filter((customer) => isWithinWindow(customer.lastActiveOn, today)).length,
    suspended: customers.filter((customer) => getAccountStatus(customer) === 'suspended').length,
    signInMethods: CUSTOMER_SIGN_IN_METHODS.map((method) => ({
      method,
      count: customers.filter((customer) => customer.signInMethod === method).length,
    })).sort((a, b) => b.count - a.count),
    topDistricts,
    otherDistrictsCount: districts.slice(shownCount).reduce((total, item) => total + item.count, 0),
  }
}
