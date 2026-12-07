'use client'

import type { RestaurantStatusFilter } from '@mitay/core/administration'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FilterChipGroup, FilterChipGroupSkeleton } from '@mitay/ui/molecules/filter-chips'
import { SearchInput } from '@mitay/ui/molecules/search-input'
import type { RestaurantListController } from '@/modules/administration/presentation/restaurants/hooks/useRestaurantList'

const statusFilterLabels: Record<RestaurantStatusFilter, string> = {
  all: 'Todos',
  active: 'Activos',
  suspended: 'Suspendidos',
}

const statusFilters = Object.keys(statusFilterLabels) as RestaurantStatusFilter[]

export function RestaurantFiltersSection({ list }: { list?: RestaurantListController }) {
  if (!list) {
    return (
      <div aria-hidden className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Skeleton className="h-11 w-full md:max-w-sm" />
        <FilterChipGroupSkeleton count={statusFilters.length} />
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <SearchInput
        aria-label="Buscar restaurante"
        placeholder="Buscar restaurante o propietario"
        value={list.query}
        onValueChange={list.setQuery}
        className="md:max-w-sm"
      />
      <FilterChipGroup
        label="Filtrar por estado"
        options={statusFilters.map((value) => ({ value, label: statusFilterLabels[value], count: list.counts[value] }))}
        value={list.statusFilter}
        onValueChange={list.setStatusFilter}
      />
    </div>
  )
}
