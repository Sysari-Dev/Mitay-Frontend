'use client'

import { Tags } from 'lucide-react'
import { countDishesInCategory, type DishAvailabilityFilter } from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import { Select } from '@mitay/ui/atoms/select'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'
import { FilterChip, FilterChipGroupSkeleton, filterChipGroupClassName } from '@mitay/ui/molecules/filter-chips'
import { SearchInput } from '@mitay/ui/molecules/search-input'
import type { CatalogController } from '@/modules/catalog/presentation/catalog/hooks/useCatalog'
import { ViewModeToggle } from '@/modules/catalog/presentation/shared/components/ViewModeToggle'
import type { ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

type CatalogToolbarSectionProps = {
  catalog?: CatalogController
  viewMode?: ViewMode
  onViewModeChange?: (mode: ViewMode) => void
  onManageCategories?: () => void
}

export function CatalogToolbarSection({
  catalog,
  viewMode = 'grid',
  onViewModeChange = () => {},
  onManageCategories,
}: CatalogToolbarSectionProps) {
  if (!catalog) {
    return (
      <div aria-hidden className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-11 flex-1" />
          <Skeleton className="h-11 sm:w-48" />
          <Skeleton className="h-11 sm:w-36" />
          <Skeleton className="h-11 sm:w-44" />
        </div>
        <FilterChipGroupSkeleton count={5} />
      </div>
    )
  }
  const availabilityOptions = [
    { value: 'all', label: 'Todos' },
    { value: 'available', label: 'Disponibles' },
    { value: 'sold-out', label: `Agotados (${catalog.soldOutCount})` },
  ]
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex gap-3 sm:flex-1">
          <SearchInput
            aria-label="Buscar platos"
            placeholder="Buscar por nombre o descripción"
            value={catalog.filters.query}
            onValueChange={catalog.setQuery}
            className="min-w-0 flex-1"
          />
          <ViewModeToggle value={viewMode} onChange={onViewModeChange} className="sm:hidden" />
        </div>
        <div className="flex gap-3">
          <Select
            aria-label="Filtrar por estado"
            options={availabilityOptions}
            value={catalog.filters.availability}
            onValueChange={(value) => catalog.setAvailabilityFilter(value as DishAvailabilityFilter)}
            className="min-w-0 flex-1 sm:w-48 sm:flex-none"
          />
          <Button variant="outline" color="neutral" onClick={onManageCategories} className="h-11 shrink-0">
            <Tags aria-hidden />
            Categorías
          </Button>
          <ViewModeToggle value={viewMode} onChange={onViewModeChange} className="hidden sm:inline-flex" />
        </div>
      </div>
      <div
        role="group"
        aria-label="Filtrar por categoría"
        className={cn(filterChipGroupClassName, '-mx-4 px-4 sm:mx-0 sm:flex-wrap sm:px-0')}
      >
        <FilterChip
          label="Todas"
          count={catalog.dishes.length}
          isActive={catalog.filters.categoryId === null}
          onClick={() => catalog.setCategoryFilter(null)}
        />
        {catalog.categories.map((category) => (
          <FilterChip
            key={category.id}
            label={category.name}
            count={countDishesInCategory(catalog.dishes, category.id)}
            isActive={catalog.filters.categoryId === category.id}
            onClick={() => catalog.setCategoryFilter(category.id)}
          />
        ))}
      </div>
    </div>
  )
}
