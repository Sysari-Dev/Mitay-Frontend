import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { ManagedCity } from '@mitay/core/administration'
import { StatusBadge } from '@mitay/ui/molecules/status-badge'
import { DataListRow } from '@mitay/ui/organisms/data-list'

export const cityListColumns = ['Ciudad', 'Restaurantes', 'Estado', '']

export const cityListGridClassName = 'md:grid-cols-[minmax(0,1fr)_8rem_8rem_1.25rem]'

function formatRestaurantCount(count: number) {
  return count === 1 ? '1 restaurante' : `${count} restaurantes`
}

export function CityListItem({ city }: { city: ManagedCity }) {
  return (
    <DataListRow asChild gridClassName={cityListGridClassName}>
      <Link href={`/cities/${city.id}`}>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:contents">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-semibold">{city.name}</span>
            <span className="text-muted-foreground truncate font-mono text-xs">/{city.slug}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:contents">
            <span className="text-muted-foreground text-sm tabular-nums md:text-foreground">
              {formatRestaurantCount(city.restaurantCount)}
            </span>
            <StatusBadge tone={city.isActive ? 'success' : 'neutral'}>
              {city.isActive ? 'Activa' : 'Inactiva'}
            </StatusBadge>
          </div>
        </div>
        <ChevronRight aria-hidden className="text-muted-foreground mt-0.5 size-5 shrink-0 md:mt-0" />
      </Link>
    </DataListRow>
  )
}
