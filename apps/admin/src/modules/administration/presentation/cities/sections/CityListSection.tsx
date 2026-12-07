import Link from 'next/link'
import { MapPin, Plus } from 'lucide-react'
import type { ManagedCity } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { DataList, DataListSkeleton } from '@mitay/ui/organisms/data-list'
import {
  CityListItem,
  cityListColumns,
  cityListGridClassName,
} from '@/modules/administration/presentation/cities/components/CityListItem'

export function CityListSection({ cities }: { cities?: ManagedCity[] }) {
  if (!cities) return <DataListSkeleton columns={cityListColumns} gridClassName={cityListGridClassName} rows={3} />
  if (cities.length === 0) {
    return (
      <EmptyState
        icon={<MapPin />}
        title="Aún no hay ciudades"
        description="Agrega la primera ciudad para que los restaurantes puedan registrarse en ella."
        action={
          <Button asChild>
            <Link href="/cities/new">
              <Plus aria-hidden />
              Agregar ciudad
            </Link>
          </Button>
        }
      />
    )
  }
  return (
    <DataList label="Ciudades" columns={cityListColumns} gridClassName={cityListGridClassName}>
      {cities.map((city) => (
        <CityListItem key={city.id} city={city} />
      ))}
    </DataList>
  )
}
