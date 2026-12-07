import { describe, expect, it } from 'vitest'
import { searchRestaurants, type ManagedRestaurant } from './restaurantModeration'

function restaurant(id: string, name: string, registeredOn: string, overrides: Partial<ManagedRestaurant> = {}): ManagedRestaurant {
  return {
    id,
    name,
    districtName: 'Abancay',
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

