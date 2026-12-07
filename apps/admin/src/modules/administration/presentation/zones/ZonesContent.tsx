'use client'

import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { ZonesBody } from '@/modules/administration/presentation/zones/ZonesBody'
import { ZoneDialogs } from '@/modules/administration/presentation/zones/components/ZoneDialogs'
import { useZones } from '@/modules/administration/presentation/zones/hooks/useZones'
import {
  geoZonesFixture,
  initiallyExpandedZoneIds,
} from '@/modules/administration/presentation/shared/fixtures/geoZonesFixture'

const emptyZones = { regions: [], provinces: [], districts: [] }

export function ZonesContent() {
  const status = usePreviewState()
  const controller = useZones(status === 'empty' ? emptyZones : geoZonesFixture, initiallyExpandedZoneIds)
  if (status === 'loading') return <ZonesBody />
  if (status === 'error') return <ErrorState title="No pudimos cargar las zonas" />
  return (
    <>
      <ZonesBody controller={controller} />
      <ZoneDialogs controller={controller} />
    </>
  )
}
