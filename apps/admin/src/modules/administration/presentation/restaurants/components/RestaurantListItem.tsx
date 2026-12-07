import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getRestaurantAccountStatus, type ManagedRestaurant } from '@mitay/core/administration'
import { DataListRow } from '@mitay/ui/organisms/data-list'
import { RestaurantStatusBadge } from '@/modules/administration/presentation/shared/components/RestaurantStatusBadge'
import { formatAdminDate } from '@/modules/administration/presentation/shared/restaurantCopy'

export const restaurantListColumns = ['Restaurante', 'Propietario', 'Estado', 'Registro', '']

export const restaurantListGridClassName = 'md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.4fr)_8rem_8rem_1.25rem]'

export function RestaurantListItem({ restaurant }: { restaurant: ManagedRestaurant }) {
  return (
    <DataListRow asChild gridClassName={restaurantListGridClassName}>
      <Link href={`/restaurants/${restaurant.id}`}>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:contents">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-semibold">{restaurant.name}</span>
            <span className="text-muted-foreground truncate text-sm">{restaurant.districtName}</span>
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm">{restaurant.owner.fullName}</span>
            <span className="text-muted-foreground truncate text-sm">{restaurant.owner.email}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:contents">
            <RestaurantStatusBadge status={getRestaurantAccountStatus(restaurant)} />
            <span className="text-muted-foreground text-sm tabular-nums">
              <span className="md:sr-only">Registrado el </span>
              {formatAdminDate(restaurant.registeredOn)}
            </span>
          </div>
        </div>
        <ChevronRight aria-hidden className="text-muted-foreground mt-0.5 size-5 shrink-0 md:mt-0" />
      </Link>
    </DataListRow>
  )
}
