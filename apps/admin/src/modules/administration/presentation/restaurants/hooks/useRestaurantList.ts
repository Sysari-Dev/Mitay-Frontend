'use client'

import { useMemo, useState } from 'react'
import {
  countAccountsByStatus,
  searchRestaurants,
  type AccountStatusFilter,
  type ManagedRestaurant,
} from '@mitay/core/administration'

export function useRestaurantList(restaurants: ManagedRestaurant[]) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<AccountStatusFilter>('all')
  const visibleRestaurants = useMemo(
    () => searchRestaurants(restaurants, { query, status: statusFilter }),
    [restaurants, query, statusFilter],
  )
  const counts = useMemo(() => countAccountsByStatus(restaurants), [restaurants])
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
