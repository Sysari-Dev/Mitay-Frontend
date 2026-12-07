'use client'

import type { AnnouncementAudienceFilter } from '@mitay/core/notifications'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FilterChipGroup, FilterChipGroupSkeleton } from '@mitay/ui/molecules/filter-chips'
import { SearchInput } from '@mitay/ui/molecules/search-input'
import type { AnnouncementListController } from '@/modules/notifications/presentation/announcements/hooks/useAnnouncementList'

const audienceFilterLabels: Record<AnnouncementAudienceFilter, string> = {
  all: 'Todos',
  broadcast: 'Masivos',
  direct: 'A un restaurante',
}

const audienceFilters = Object.keys(audienceFilterLabels) as AnnouncementAudienceFilter[]

const layoutClassName = 'flex flex-col gap-3 md:flex-row md:items-center md:justify-between'

export function AnnouncementFiltersSection({ list }: { list?: AnnouncementListController }) {
  if (!list) {
    return (
      <div aria-hidden className={layoutClassName}>
        <Skeleton className="h-11 w-full md:max-w-sm" />
        <FilterChipGroupSkeleton count={audienceFilters.length} />
      </div>
    )
  }
  return (
    <div className={layoutClassName}>
      <SearchInput
        aria-label="Buscar aviso"
        placeholder="Buscar por título o restaurante"
        value={list.query}
        onValueChange={list.setQuery}
        className="md:max-w-sm"
      />
      <FilterChipGroup
        label="Filtrar por destinatarios"
        options={audienceFilters.map((value) => ({ value, label: audienceFilterLabels[value], count: list.counts[value] }))}
        value={list.audienceFilter}
        onValueChange={list.setAudienceFilter}
      />
    </div>
  )
}
