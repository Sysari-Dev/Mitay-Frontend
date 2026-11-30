import type { DashboardData } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'
import { BusinessShortcutsSection } from '@/modules/analytics/presentation/dashboard/sections/BusinessShortcutsSection'
import { DashboardHeaderSection } from '@/modules/analytics/presentation/dashboard/sections/DashboardHeaderSection'
import { OrderIntentsSection } from '@/modules/analytics/presentation/dashboard/sections/OrderIntentsSection'

export function DashboardBody({ dashboard }: { dashboard?: DashboardData }) {
  return (
    <div aria-busy={!dashboard} className="flex flex-col gap-6">
      {!dashboard && (
        <span role="status" className="sr-only">
          Cargando inicio
        </span>
      )}
      <DashboardHeaderSection dashboard={dashboard} />
      <OrderIntentsSection dashboard={dashboard} />
      <BusinessShortcutsSection dashboard={dashboard} />
    </div>
  )
}
