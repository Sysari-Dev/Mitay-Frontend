import { describe, expect, it } from 'vitest'
import {
  countRestaurantsByStatus,
  getRestaurantAccountStatus,
  reactivateRestaurant,
  searchRestaurants,
  suspendRestaurant,
  suspensionReasonSchema,
  type ManagedRestaurant,
} from './restaurantModeration'

function restaurant(id: string, name: string, registeredOn: string, overrides: Partial<ManagedRestaurant> = {}): ManagedRestaurant {
  return {
    id,
    name,
    slug: id,
    citySlug: 'abancay',
    cityName: 'Abancay',
    address: 'Jr. Arequipa 120',
    whatsapp: '987654321',
    registeredOn,
    owner: { fullName: `Dueño ${name}`, email: `${id}@correo.pe`, phone: '987654321' },
    suspension: null,
    ...overrides,
  }
}

const picanteria = restaurant('picanteria', 'Picantería Doña Juana', '2026-11-10', {
  owner: { fullName: 'Juana Quispe', email: 'juana@correo.pe', phone: '987654321' },
})
const polleria = restaurant('polleria', 'Pollería El Leñador', '2026-11-20', {
  suspension: { reason: 'Carta con precios engañosos', suspendedOn: '2026-12-01' },
})
const cevicheria = restaurant('cevicheria', 'Cevichería Mar Azul', '2026-11-20')
const restaurants = [picanteria, polleria, cevicheria]

describe('getRestaurantAccountStatus', () => {
  it('is active without a suspension', () => {
    expect(getRestaurantAccountStatus(picanteria)).toBe('active')
  })

  it('is suspended with a suspension', () => {
    expect(getRestaurantAccountStatus(polleria)).toBe('suspended')
  })
})

describe('searchRestaurants', () => {
  it('sorts by newest registration and then by name', () => {
    const result = searchRestaurants(restaurants, { query: '', status: 'all' })
    expect(result.map((item) => item.id)).toEqual(['cevicheria', 'polleria', 'picanteria'])
  })

  it('filters by status', () => {
    expect(searchRestaurants(restaurants, { query: '', status: 'suspended' })).toEqual([polleria])
    expect(searchRestaurants(restaurants, { query: '', status: 'active' })).toHaveLength(2)
  })

  it('matches the name ignoring accents and case', () => {
    expect(searchRestaurants(restaurants, { query: 'LENADOR', status: 'all' })).toEqual([polleria])
  })

  it('matches the owner name and email', () => {
    expect(searchRestaurants(restaurants, { query: 'quispe', status: 'all' })).toEqual([picanteria])
    expect(searchRestaurants(restaurants, { query: 'juana@', status: 'all' })).toEqual([picanteria])
  })

  it('combines the query with the status filter', () => {
    expect(searchRestaurants(restaurants, { query: 'juana', status: 'suspended' })).toEqual([])
  })

  it('does not mutate the input', () => {
    const input = [...restaurants]
    searchRestaurants(input, { query: '', status: 'all' })
    expect(input).toEqual(restaurants)
  })
})

describe('countRestaurantsByStatus', () => {
  it('counts every status', () => {
    expect(countRestaurantsByStatus(restaurants)).toEqual({ all: 3, active: 2, suspended: 1 })
  })
})

describe('suspensionReasonSchema', () => {
  it('rejects an empty reason', () => {
    expect(suspensionReasonSchema.safeParse('   ').success).toBe(false)
  })

  it('rejects a reason that is too short', () => {
    expect(suspensionReasonSchema.safeParse('Spam').success).toBe(false)
  })

  it('accepts and trims a clear reason', () => {
    expect(suspensionReasonSchema.parse('  Fotos de otro restaurante  ')).toBe('Fotos de otro restaurante')
  })
})

describe('suspendRestaurant and reactivateRestaurant', () => {
  it('suspends with the trimmed reason and date', () => {
    const suspended = suspendRestaurant(picanteria, ' Datos de contacto falsos ', '2026-12-07')
    expect(suspended.suspension).toEqual({ reason: 'Datos de contacto falsos', suspendedOn: '2026-12-07' })
    expect(picanteria.suspension).toBeNull()
  })

  it('throws when the reason is invalid', () => {
    expect(() => suspendRestaurant(picanteria, 'corto', '2026-12-07')).toThrow()
  })

  it('reactivates by clearing the suspension', () => {
    expect(getRestaurantAccountStatus(reactivateRestaurant(polleria))).toBe('active')
  })
})
