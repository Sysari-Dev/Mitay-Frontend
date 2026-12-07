'use client'

import { Plus } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import type { ZonesController } from '@/modules/administration/presentation/zones/hooks/useZones'
import { ZoneToolbarSection } from '@/modules/administration/presentation/zones/sections/ZoneToolbarSection'
import { ZoneTreeSection } from '@/modules/administration/presentation/zones/sections/ZoneTreeSection'
import { formatCount } from '@/modules/administration/presentation/zones/zoneCopy'

export function ZonesBody({ controller }: { controller?: ZonesController }) {
  const hasZones = !controller || controller.tree.length > 0
  return (
    <div aria-busy={!controller} className="flex flex-col gap-6">
      {!controller && (
        <span role="status" className="sr-only">
          Cargando zonas
        </span>
      )}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Zonas</h1>
          {controller ? (
            <p className="text-muted-foreground">
              {formatCount(controller.availableDistrictCount, 'distrito disponible', 'distritos disponibles')} en la app
            </p>
          ) : (
            <Skeleton className="h-5 w-56" />
          )}
        </div>
        {controller && hasZones && (
          <Button animated className="w-full sm:w-auto" onClick={() => controller.setAddTarget({ level: 'region', parent: null })}>
            <Plus aria-hidden />
            Agregar región
          </Button>
        )}
      </header>
      <p className="text-muted-foreground max-w-2xl text-sm">
        Un distrito aparece en la app solo si él, su provincia y su región están activos. Al desactivar una región o
        provincia, sus distritos conservan su estado.
      </p>
      {hasZones && <ZoneToolbarSection controller={controller} />}
      <ZoneTreeSection controller={controller} />
      <p role="status" className="sr-only">
        {controller?.announcement}
      </p>
    </div>
  )
}
