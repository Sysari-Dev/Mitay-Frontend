import { describe, expect, it } from 'vitest'
import type { WeeklySchedule } from '../../shared-kernel/schedule'
import { getPublicRestaurantPath, getRestaurantOpenStatus } from './openStatus'

const lunchAndDinner = [
  { opens: '11:00', closes: '16:00' },
  { opens: '18:00', closes: '22:30' },
]

const schedule: WeeklySchedule = {
  0: [],
  1: [],
  2: lunchAndDinner,
  3: lunchAndDinner,
  4: lunchAndDinner,
  5: [{ opens: '19:00', closes: '02:00' }],
  6: [],
}

function limaTime(isoWithoutOffset: string) {
  return new Date(`${isoWithoutOffset}-05:00`)
}

describe('getRestaurantOpenStatus', () => {
  it('is paused when the owner closed it manually', () => {
    expect(getRestaurantOpenStatus({ schedule, isOpenManual: false }, limaTime('2026-12-03T12:00:00'))).toEqual({
      state: 'paused',
      changesAt: null,
    })
  })

  it('is open with the closing time of the current range', () => {
    expect(getRestaurantOpenStatus({ schedule, isOpenManual: true }, limaTime('2026-12-03T12:00:00'))).toEqual({
      state: 'open',
      changesAt: '16:00',
    })
  })

  it('is closed with the next opening time of the day', () => {
    expect(getRestaurantOpenStatus({ schedule, isOpenManual: true }, limaTime('2026-12-03T16:30:00'))).toEqual({
      state: 'closed',
      changesAt: '18:00',
    })
  })

  it('is closed without a time when nothing else opens today', () => {
    expect(getRestaurantOpenStatus({ schedule, isOpenManual: true }, limaTime('2026-12-03T23:00:00'))).toEqual({
      state: 'closed',
      changesAt: null,
    })
  })

  it('stays open after midnight for a range that started the day before', () => {
    expect(getRestaurantOpenStatus({ schedule, isOpenManual: true }, limaTime('2026-12-05T01:00:00'))).toEqual({
      state: 'open',
      changesAt: '02:00',
    })
  })
})

describe('getPublicRestaurantPath', () => {
  it('builds the Spanish public route', () => {
    expect(getPublicRestaurantPath('abancay', 'picanteria-dona-juana')).toBe('/abancay/restaurantes/picanteria-dona-juana')
  })
})
