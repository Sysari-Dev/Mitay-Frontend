import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'
import type { DashboardData } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'
import { getOpenStatusLabel, openStateDotClassNames } from '@/modules/restaurant/presentation/shared/openStatusLabel'

export function DashboardHeaderSection({ dashboard }: { dashboard?: DashboardData }) {
  if (!dashboard) {
    return (
      <header className="flex flex-col gap-2">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-5 w-64" />
      </header>
    )
  }
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Hola, {dashboard.firstName}</h1>
      <p className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1">
        <span>{dashboard.restaurantName}</span>
        <span aria-hidden>·</span>
        <span className="text-foreground inline-flex items-center gap-1.5 text-sm font-medium">
          <span
            aria-hidden
            className={cn('size-2 rounded-full', openStateDotClassNames[dashboard.openStatus.state])}
          />
          {getOpenStatusLabel(dashboard.openStatus)}
        </span>
      </p>
    </header>
  )
}
