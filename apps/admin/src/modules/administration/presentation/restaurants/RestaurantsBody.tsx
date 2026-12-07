import { Skeleton } from '@mitay/ui/atoms/skeleton'
import type { RestaurantListController } from '@/modules/administration/presentation/restaurants/hooks/useRestaurantList'
import { RestaurantFiltersSection } from '@/modules/administration/presentation/restaurants/sections/RestaurantFiltersSection'
import { RestaurantListSection } from '@/modules/administration/presentation/restaurants/sections/RestaurantListSection'

function formatSummary(list: RestaurantListController) {
  const { all, suspended } = list.counts
  if (all === 0) return 'Ningún restaurante registrado todavía'
  const total = all === 1 ? '1 restaurante registrado' : `${all} restaurantes registrados`
  if (suspended === 0) return total
  return `${total} · ${suspended === 1 ? '1 suspendido' : `${suspended} suspendidos`}`
}

export function RestaurantsBody({ list }: { list?: RestaurantListController }) {
  return (
    <div aria-busy={!list} className="flex flex-col gap-6">
      {!list && (
        <span role="status" className="sr-only">
          Cargando restaurantes
        </span>
      )}
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Restaurantes</h1>
        {list ? <p className="text-muted-foreground">{formatSummary(list)}</p> : <Skeleton className="h-5 w-56" />}
      </header>
      {(!list || list.totalCount > 0) && <RestaurantFiltersSection list={list} />}
      <RestaurantListSection list={list} />
    </div>
  )
}
