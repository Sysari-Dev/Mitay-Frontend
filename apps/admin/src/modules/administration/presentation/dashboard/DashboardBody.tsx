import type { DashboardStats } from '@/modules/administration/presentation/dashboard/hooks/useDashboardStats'
import { CustomerStatsSection } from '@/modules/administration/presentation/dashboard/sections/CustomerStatsSection'

export function DashboardBody({ stats }: { stats?: DashboardStats }) {
  return (
    <div aria-busy={!stats} className="flex flex-col gap-6">
      {!stats && (
        <span role="status" className="sr-only">
          Cargando estadísticas
        </span>
      )}
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Inicio</h1>
        <p className="text-muted-foreground">Cómo va MITAY: quiénes usan la app y desde dónde.</p>
      </header>
      <CustomerStatsSection stats={stats?.customerStats} />
    </div>
  )
}
