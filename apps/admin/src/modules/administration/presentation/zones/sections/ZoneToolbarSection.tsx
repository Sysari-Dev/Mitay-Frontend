'use client'

import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FilterChipGroup, FilterChipGroupSkeleton } from '@mitay/ui/molecules/filter-chips'
import { SearchInput } from '@mitay/ui/molecules/search-input'
import type { ZonesController, ZoneStatusFilter } from '@/modules/administration/presentation/zones/hooks/useZones'

const statusOptions: { value: ZoneStatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'active', label: 'Activas' },
]

export function ZoneToolbarSection({ controller }: { controller?: ZonesController }) {
  if (!controller) {
    return (
      <div aria-hidden className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Skeleton className="h-11 w-full md:max-w-md" />
        <FilterChipGroupSkeleton count={statusOptions.length} />
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <SearchInput
        aria-label="Buscar zona"
        placeholder="Buscar nombre o UBIGEO"
        value={controller.query}
        onValueChange={controller.setQuery}
        className="md:max-w-md"
      />
      <FilterChipGroup
        label="Filtrar por estado"
        options={statusOptions}
        value={controller.statusFilter}
        onValueChange={controller.setStatusFilter}
      />
    </div>
  )
}
