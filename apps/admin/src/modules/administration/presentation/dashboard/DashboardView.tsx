import { Suspense } from 'react'
import { DashboardBody } from '@/modules/administration/presentation/dashboard/DashboardBody'
import { DashboardContent } from '@/modules/administration/presentation/dashboard/DashboardContent'

export function DashboardView() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<DashboardBody />}>
        <DashboardContent />
      </Suspense>
    </div>
  )
}
