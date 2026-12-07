import { describe, expect, it } from 'vitest'
import { searchCustomers, summarizeCustomers, type ManagedCustomer } from './customerDirectory'

function customer(id: string, overrides: Partial<ManagedCustomer> = {}): ManagedCustomer {
  return {
    id,
    fullName: `Cliente ${id}`,
    email: `${id}@correo.pe`,
    signInMethod: 'google',
    districtName: 'Abancay',
    registeredOn: '2026-10-01',
    lastActiveOn: '2026-10-01',
    orderIntentCount: 0,
    suspension: null,
    ...overrides,
  }
}

const today = '2026-12-07'

describe('searchCustomers', () => {
  const rosa = customer('rosa', { fullName: 'Rosa Huamán', registeredOn: '2026-12-01' })
  const ana = customer('ana', {
    fullName: 'Ana Pérez',
    email: 'ana.perez@gmail.com',
    suspension: { reason: 'Spam a restaurantes', suspendedOn: '2026-12-02' },
  })
  const list = [ana, rosa]

  it('sorts by newest registration', () => {
    expect(searchCustomers(list, { query: '', status: 'all' }).map((item) => item.id)).toEqual(['rosa', 'ana'])
  })

  it('matches name or email ignoring accents and filters by status', () => {
    expect(searchCustomers(list, { query: 'huaman', status: 'all' })).toEqual([rosa])
    expect(searchCustomers(list, { query: 'perez@', status: 'all' })).toEqual([ana])
    expect(searchCustomers(list, { query: '', status: 'suspended' })).toEqual([ana])
  })
})

describe('summarizeCustomers', () => {
  it('counts new and active customers in the last 30 days', () => {
    const stats = summarizeCustomers(
      [
        customer('new', { registeredOn: '2026-12-01', lastActiveOn: '2026-12-06' }),
        customer('edge', { registeredOn: '2026-11-08', lastActiveOn: '2026-11-07' }),
        customer('old'),
      ],
      today,
    )
    expect(stats).toMatchObject({ total: 3, newInWindow: 2, activeInWindow: 1, suspended: 0 })
  })

  it('counts every sign in method, most used first', () => {
    const stats = summarizeCustomers(
      [customer('a', { signInMethod: 'email' }), customer('b', { signInMethod: 'email' }), customer('c')],
      today,
    )
    expect(stats.signInMethods).toEqual([
      { method: 'email', count: 2 },
      { method: 'google', count: 1 },
    ])
    expect(summarizeCustomers([], today).signInMethods).toEqual([
      { method: 'google', count: 0 },
      { method: 'email', count: 0 },
    ])
  })

  it('ranks districts, leaves unknown last and groups the rest', () => {
    const districts = ['Abancay', 'Abancay', 'Tamburco', 'Curahuasi', 'Lambrama', 'Circa', 'Chacoche', null]
    const stats = summarizeCustomers(
      districts.map((districtName, index) => customer(String(index), { districtName })),
      today,
    )
    expect(stats.topDistricts).toEqual([
      { districtName: 'Abancay', count: 2 },
      { districtName: 'Chacoche', count: 1 },
      { districtName: 'Circa', count: 1 },
      { districtName: 'Curahuasi', count: 1 },
      { districtName: 'Lambrama', count: 1 },
    ])
    expect(stats.otherDistrictsCount).toBe(2)
  })

  it('shows a single leftover district instead of grouping it', () => {
    const districts = ['Abancay', 'Tamburco', 'Curahuasi', 'Lambrama', 'Circa', null]
    const stats = summarizeCustomers(
      districts.map((districtName, index) => customer(String(index), { districtName })),
      today,
    )
    expect(stats.topDistricts).toHaveLength(6)
    expect(stats.topDistricts.at(-1)).toEqual({ districtName: null, count: 1 })
    expect(stats.otherDistrictsCount).toBe(0)
  })
})
