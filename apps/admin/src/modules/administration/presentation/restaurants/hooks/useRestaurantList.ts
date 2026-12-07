'use client'

import { useMemo, useState } from 'react'
import {
  countRestaurantsByStatus,
  searchRestaurants,
  type ManagedRestaurant,
  type RestaurantStatusFilter,
} from '@mitay/core/administration'

export function useRestaurantList(restaurants: ManagedRestaurant[]) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<RestaurantStatusFilter>('all')
  const visibleRestaurants = useMemo(
    () => searchRestaurants(restaurants, { query, status: statusFilter }),
    [restaurants, query, statusFilter],
  )
  const counts = useMemo(() => countRestaurantsByStatus(restaurants), [restaurants])
  const hasFilters = query.trim() !== '' || statusFilter !== 'all'

  function clearFilters() {
    setQuery('')
    setStatusFilter('all')
  }

  return {
    totalCount: restaurants.length,
    restaurants: visibleRestaurants,
    counts,
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    hasFilters,
    clearFilters,
  }
}

export type RestaurantListController = ReturnType<typeof useRestaurantList>
