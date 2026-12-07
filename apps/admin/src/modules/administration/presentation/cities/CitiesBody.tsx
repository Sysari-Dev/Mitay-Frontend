import Link from 'next/link'
import { Plus } from 'lucide-react'
import { countCitiesByStatus, type ManagedCity } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { CityListSection } from '@/modules/administration/presentation/cities/sections/CityListSection'

function formatSummary(cities: ManagedCity[]) {
  const { all, active } = countCitiesByStatus(cities)
  if (all === 0) return 'Ninguna ciudad todavía'
  const total = all === 1 ? '1 ciudad' : `${all} ciudades`
  return `${total} · ${active === 1 ? '1 activa' : `${active} activas`}`
}

export function CitiesBody({ cities }: { cities?: ManagedCity[] }) {
  const hasCities = !cities || cities.length > 0
  return (
    <div aria-busy={!cities} className="flex flex-col gap-6">
      {!cities && (
        <span role="status" className="sr-only">
          Cargando ciudades
        </span>
      )}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Ciudades</h1>
          {cities ? <p className="text-muted-foreground">{formatSummary(cities)}</p> : <Skeleton className="h-5 w-40" />}
        </div>
        {hasCities && (
          <Button asChild animated className="w-full sm:w-auto">
            <Link href="/cities/new">
              <Plus aria-hidden />
              Nueva ciudad
            </Link>
          </Button>
        )}
      </header>
      <p className="text-muted-foreground max-w-2xl text-sm">
        Solo las ciudades activas aparecen en la web y en el registro de restaurantes.
      </p>
      <CityListSection cities={cities} />
    </div>
  )
}
