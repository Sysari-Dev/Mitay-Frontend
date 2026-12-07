'use client'

import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { AddZoneDialog } from '@/modules/administration/presentation/zones/components/AddZoneDialog'
import { DistrictCenterDialog } from '@/modules/administration/presentation/zones/components/DistrictCenterDialog'
import type { ZonesController } from '@/modules/administration/presentation/zones/hooks/useZones'
import { formatCount, zoneLevelLabels } from '@/modules/administration/presentation/zones/zoneCopy'
import { fallbackZoneCenter } from '@/modules/administration/presentation/shared/fixtures/geoZonesFixture'

export function ZoneDialogs({ controller }: { controller: ZonesController }) {
  const pending = controller.pendingDeactivation
  return (
    <>
      <AddZoneDialog
        target={controller.addTarget}
        zones={controller.zones}
        fallbackCenter={fallbackZoneCenter}
        onOpenChange={(open) => !open && controller.setAddTarget(null)}
        onAdd={controller.addZone}
      />
      <DistrictCenterDialog
        district={controller.centerTarget}
        onOpenChange={(open) => !open && controller.setCenterTarget(null)}
        onSave={controller.saveCenter}
      />
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(open) => !open && controller.setPendingDeactivation(null)}
        title={pending ? `¿Desactivar ${zoneLevelLabels[pending.level].toLowerCase()} ${pending.name}?` : ''}
        description={
          pending
            ? `Tiene ${formatCount(pending.restaurantCount, 'restaurante', 'restaurantes')}. Dejarán de aparecer en la app hasta que la vuelvas a activar. No se borra nada.`
            : ''
        }
        confirmLabel="Desactivar"
        onConfirm={controller.confirmDeactivation}
      />
    </>
  )
}
