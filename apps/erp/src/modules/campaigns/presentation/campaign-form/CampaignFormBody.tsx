import type { DateKey } from '@mitay/core/shared-kernel'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { CampaignPreviewCard } from '@/modules/campaigns/presentation/campaign-form/components/CampaignPreviewCard'
import { CampaignDatesSection } from '@/modules/campaigns/presentation/campaign-form/sections/CampaignDatesSection'
import { CampaignDetailsSection } from '@/modules/campaigns/presentation/campaign-form/sections/CampaignDetailsSection'
import { CampaignImageSection } from '@/modules/campaigns/presentation/campaign-form/sections/CampaignImageSection'

type CampaignFormBodyProps = {
  today?: DateKey
}

export function CampaignFormBody({ today }: CampaignFormBodyProps) {
  const isLoading = today === undefined
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {isLoading && (
        <span role="status" className="sr-only">
          Cargando campaña
        </span>
      )}
      <div className="flex flex-col gap-6 lg:col-span-2">
        <CampaignDetailsSection isLoading={isLoading} />
        <CampaignImageSection isLoading={isLoading} />
        <CampaignDatesSection today={today ?? ''} isLoading={isLoading} />
      </div>
      <aside aria-labelledby="campaign-preview-title" className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
        <h2 id="campaign-preview-title" className="text-sm font-semibold">
          Vista previa
        </h2>
        {today === undefined ? (
          <div className="flex flex-col gap-4">
            <Skeleton className="aspect-3/1 w-full rounded-xl" />
            <Skeleton className="aspect-square w-32 rounded-xl" />
          </div>
        ) : (
          <CampaignPreviewCard today={today} />
        )}
      </aside>
    </div>
  )
}
