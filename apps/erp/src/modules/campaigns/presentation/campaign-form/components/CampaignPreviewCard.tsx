'use client'

import { useFormContext, useWatch } from 'react-hook-form'
import { getCampaignStatus, type CampaignFormInput } from '@mitay/core/campaigns'
import { isDateKey, type DateKey } from '@mitay/core/shared-kernel'
import { CampaignImage } from '@/modules/campaigns/presentation/shared/components/CampaignImage'
import { CampaignStatusBadge } from '@/modules/campaigns/presentation/shared/components/CampaignStatusBadge'

export function CampaignPreviewCard({ today }: { today: DateKey }) {
  const { control } = useFormContext<CampaignFormInput>()
  const [bannerUrl, squareImageUrl, startsOn, endsOn] = useWatch({
    control,
    name: ['bannerUrl', 'squareImageUrl', 'startsOn', 'endsOn'],
  })
  const hasValidDates = isDateKey(startsOn) && isDateKey(endsOn) && startsOn <= endsOn
  const status = hasValidDates ? getCampaignStatus({ startsOn, endsOn }, today) : null
  return (
    <div className="flex flex-col gap-4">
      <figure className="flex flex-col gap-1.5">
        <div className="border-border relative overflow-hidden rounded-xl border">
          <CampaignImage imageUrl={bannerUrl} format="banner" sizes="(min-width: 1024px) 320px, 100vw" />
          {status && <CampaignStatusBadge status={status} className="absolute top-2 left-2 shadow-sm" />}
        </div>
        <figcaption className="text-muted-foreground text-xs">Banner · 3:1</figcaption>
      </figure>
      <figure className="flex flex-col gap-1.5">
        <div className="border-border w-32 overflow-hidden rounded-xl border">
          <CampaignImage imageUrl={squareImageUrl ?? bannerUrl} format="square" sizes="128px" />
        </div>
        <figcaption className="text-muted-foreground text-xs">
          Cuadrada · 1:1{!squareImageUrl && bannerUrl ? ' · recorte del banner' : ''}
        </figcaption>
      </figure>
    </div>
  )
}
