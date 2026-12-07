import { describe, expect, it } from 'vitest'
import {
  applyCityForm,
  countCitiesByStatus,
  createCityFormSchema,
  getTakenCitySlugs,
  needsDeactivationConfirmation,
  sortCities,
  toCityFormValues,
  type ManagedCity,
} from './cityManagement'

function city(id: string, name: string, isActive: boolean, restaurantCount = 0): ManagedCity {
  return { id, name, slug: id, center: { lat: -13.6339, lng: -72.8814 }, isActive, restaurantCount }
}

const abancay = city('abancay', 'Abancay', true, 12)
const andahuaylas = city('andahuaylas', 'Andahuaylas', false)
const cusco = city('cusco', 'Cusco', true)
const cities = [cusco, andahuaylas, abancay]

const validValues = { name: 'Chalhuanca', slug: 'chalhuanca', latitude: -14.29, longitude: -73.24, isActive: true }

describe('createCityFormSchema', () => {
  it('accepts valid values', () => {
    expect(createCityFormSchema([]).safeParse(validValues).success).toBe(true)
  })

  it('rejects a slug already used by another city', () => {
    const result = createCityFormSchema(['chalhuanca']).safeParse(validValues)
    expect(result.error?.issues[0]?.message).toBe('Ya hay otra ciudad con esta dirección web')
  })

  it('rejects coordinates out of range', () => {
    expect(createCityFormSchema([]).safeParse({ ...validValues, latitude: 95 }).success).toBe(false)
  })

  it('rejects a name that is too short', () => {
    expect(createCityFormSchema([]).safeParse({ ...validValues, name: 'A' }).success).toBe(false)
  })
})

describe('getTakenCitySlugs', () => {
  it('excludes the city being edited', () => {
    expect(getTakenCitySlugs(cities, 'cusco')).toEqual(['andahuaylas', 'abancay'])
  })
})

describe('sortCities', () => {
  it('lists active cities first and then by name', () => {
    expect(sortCities(cities).map((item) => item.id)).toEqual(['abancay', 'cusco', 'andahuaylas'])
  })
})

describe('countCitiesByStatus', () => {
  it('counts active and inactive cities', () => {
    expect(countCitiesByStatus(cities)).toEqual({ all: 3, active: 2, inactive: 1 })
  })
})

describe('needsDeactivationConfirmation', () => {
  it('asks when an active city with restaurants is turned off', () => {
    expect(needsDeactivationConfirmation(abancay, false)).toBe(true)
  })

  it('does not ask for a city without restaurants', () => {
    expect(needsDeactivationConfirmation(cusco, false)).toBe(false)
  })

  it('does not ask when activating', () => {
    expect(needsDeactivationConfirmation(andahuaylas, true)).toBe(false)
  })
})

describe('toCityFormValues and applyCityForm', () => {
  it('round-trips a city through the form', () => {
    expect(applyCityForm(abancay, toCityFormValues(abancay))).toEqual(abancay)
  })

  it('applies edited values and keeps the restaurant count', () => {
    const edited = applyCityForm(abancay, { ...validValues, name: 'Abancay Centro' })
    expect(edited.name).toBe('Abancay Centro')
    expect(edited.center).toEqual({ lat: -14.29, lng: -73.24 })
    expect(edited.restaurantCount).toBe(12)
  })
})
