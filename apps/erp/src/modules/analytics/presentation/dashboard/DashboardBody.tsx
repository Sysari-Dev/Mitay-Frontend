import type { ReactNode } from 'react'
import type { DashboardData } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'
import { BusinessShortcutsSection } from '@/modules/analytics/presentation/dashboard/sections/BusinessShortcutsSection'
import { DashboardHeaderSection } from '@/modules/analytics/presentation/dashboard/sections/DashboardHeaderSection'
import { OrderIntentsSection } from '@/modules/analytics/presentation/dashboard/sections/OrderIntentsSection'
import { TableQrSection } from '@/modules/analytics/presentation/dashboard/sections/TableQrSection'

type DashboardBodyProps = {
  dashboard?: DashboardData
  appPromo?: ReactNode
}

export function DashboardBody({ dashboard, appPromo }: DashboardBodyProps) {
  return (
    <div aria-busy={!dashboard} className="flex flex-col gap-6">
      {!dashboard && (
        <span role="status" className="sr-only">
          Cargando inicio
        </span>
      )}
      <DashboardHeaderSection dashboard={dashboard} />
      {dashboard && <TableQrSection />}
      <OrderIntentsSection dashboard={dashboard} />
      <BusinessShortcutsSection dashboard={dashboard} />
      {appPromo}
    </div>
  )
}
