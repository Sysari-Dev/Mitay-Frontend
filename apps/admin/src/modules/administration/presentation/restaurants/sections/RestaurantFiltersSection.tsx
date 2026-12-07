'use client'

import type { RestaurantListController } from '@/modules/administration/presentation/restaurants/hooks/useRestaurantList'
import { AccountFilters, AccountFiltersSkeleton } from '@/modules/administration/presentation/shared/components/AccountFilters'

export function RestaurantFiltersSection({ list }: { list?: RestaurantListController }) {
  if (!list) return <AccountFiltersSkeleton />
  return (
    <AccountFilters
      searchLabel="Buscar restaurante"
      searchPlaceholder="Buscar restaurante o propietario"
      query={list.query}
      onQueryChange={list.setQuery}
      statusFilter={list.statusFilter}
      onStatusFilterChange={list.setStatusFilter}
      counts={list.counts}
    />
  )
}
