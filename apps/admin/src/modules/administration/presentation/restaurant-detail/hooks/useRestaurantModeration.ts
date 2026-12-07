'use client'

import { useState } from 'react'
import { reactivateRestaurant, suspendRestaurant, type ManagedRestaurant } from '@mitay/core/administration'
import { toDateKey } from '@mitay/core/shared-kernel'

export type ModerationChange = 'suspended' | 'reactivated'

export function useRestaurantModeration(initialRestaurant: ManagedRestaurant) {
  const [restaurant, setRestaurant] = useState(initialRestaurant)
  const [lastChange, setLastChange] = useState<ModerationChange | null>(null)

  function suspend(reason: string) {
    setRestaurant((current) => suspendRestaurant(current, reason, toDateKey(new Date())))
    setLastChange('suspended')
  }

  function reactivate() {
    setRestaurant((current) => reactivateRestaurant(current))
    setLastChange('reactivated')
  }

  return { restaurant, lastChange, suspend, reactivate }
}

export type RestaurantModerationController = ReturnType<typeof useRestaurantModeration>
