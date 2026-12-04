import { Suspense } from 'react'
import { readRequestTime } from '@/shared/server/readRequestTime'
import { DashboardBody } from '@/modules/analytics/presentation/dashboard/DashboardBody'
import { DashboardContent } from '@/modules/analytics/presentation/dashboard/DashboardContent'
import { readIsAppPromoDismissed } from '@/modules/analytics/presentation/dashboard/readIsAppPromoDismissed'

async function DashboardContentForNow() {
  const [{ today, nowIso }, isAppPromoDismissed] = await Promise.all([readRequestTime(), readIsAppPromoDismissed()])
  return <DashboardContent today={today} nowIso={nowIso} isAppPromoDismissed={isAppPromoDismissed} />
}

export function DashboardView() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<DashboardBody />}>
        <DashboardContentForNow />
      </Suspense>
    </div>
  )
}
