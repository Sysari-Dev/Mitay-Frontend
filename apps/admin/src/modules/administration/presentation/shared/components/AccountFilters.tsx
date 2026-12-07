'use client'

import type { AccountStatusFilter } from '@mitay/core/administration'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FilterChipGroup, FilterChipGroupSkeleton } from '@mitay/ui/molecules/filter-chips'
import { SearchInput } from '@mitay/ui/molecules/search-input'

const statusFilterLabels: Record<AccountStatusFilter, string> = {
  all: 'Todos',
  active: 'Activos',
  suspended: 'Suspendidos',
}

const statusFilters = Object.keys(statusFilterLabels) as AccountStatusFilter[]

const layoutClassName = 'flex flex-col gap-3 md:flex-row md:items-center md:justify-between'

export function AccountFiltersSkeleton() {
  return (
    <div aria-hidden className={layoutClassName}>
      <Skeleton className="h-11 w-full md:max-w-sm" />
      <FilterChipGroupSkeleton count={statusFilters.length} />
    </div>
  )
}

type AccountFiltersProps = {
  searchLabel: string
  searchPlaceholder: string
  query: string
  onQueryChange: (query: string) => void
  statusFilter: AccountStatusFilter
  onStatusFilterChange: (filter: AccountStatusFilter) => void
  counts: Record<AccountStatusFilter, number>
}

export function AccountFilters({
  searchLabel,
  searchPlaceholder,
  query,
  onQueryChange,
  statusFilter,
  onStatusFilterChange,
  counts,
}: AccountFiltersProps) {
  return (
    <div className={layoutClassName}>
      <SearchInput
        aria-label={searchLabel}
        placeholder={searchPlaceholder}
        value={query}
        onValueChange={onQueryChange}
        className="md:max-w-sm"
      />
      <FilterChipGroup
        label="Filtrar por estado"
        options={statusFilters.map((value) => ({ value, label: statusFilterLabels[value], count: counts[value] }))}
        value={statusFilter}
        onValueChange={onStatusFilterChange}
      />
    </div>
  )
}
