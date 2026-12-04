'use client'

import { useSyncExternalStore } from 'react'
import { getRestaurantOpenStatus, type RestaurantOpenStatus } from '@mitay/core/restaurant'
import type { RestaurantProfile } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'

const MINUTE_MS = 60_000
const CLOCK_CHECK_MS = 15_000

function subscribeToClock(onChange: () => void) {
  const intervalId = setInterval(onChange, CLOCK_CHECK_MS)
  return () => clearInterval(intervalId)
}

function readCurrentMinute() {
  return Math.floor(Date.now() / MINUTE_MS)
}

function readNoMinuteOnServer() {
  return null
}

export function useRestaurantOpenStatus(profile: RestaurantProfile): RestaurantOpenStatus | null {
  const currentMinute = useSyncExternalStore(subscribeToClock, readCurrentMinute, readNoMinuteOnServer)
  if (currentMinute === null) return null
  return getRestaurantOpenStatus(profile, new Date(currentMinute * MINUTE_MS))
}
