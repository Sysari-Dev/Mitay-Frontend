import { Suspense } from 'react'
import { CampaignsBody } from '@/modules/campaigns/presentation/campaigns/CampaignsBody'
import { CampaignsContent } from '@/modules/campaigns/presentation/campaigns/CampaignsContent'
import { readRequestTime } from '@/shared/server/readRequestTime'

async function CampaignsContentForToday() {
  const { today } = await readRequestTime()
  return <CampaignsContent today={today} />
}

export function CampaignsView() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<CampaignsBody />}>
        <CampaignsContentForToday />
      </Suspense>
    </div>
  )
}
