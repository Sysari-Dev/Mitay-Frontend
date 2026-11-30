import { MessageCircle } from 'lucide-react'
import { FREE_PLAN_METRICS_DAYS } from '@mitay/core/analytics'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { OrderIntentsChart } from '@/modules/analytics/presentation/dashboard/components/OrderIntentsChart'
import type { DashboardData } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'

function ChartSkeleton() {
  return (
    <div aria-hidden className="flex flex-col gap-3">
      <Skeleton className="h-5 w-32" />
      <div className="flex h-40 items-end gap-0.5 sm:h-48 sm:gap-1">
        {Array.from({ length: FREE_PLAN_METRICS_DAYS }, (_, index) => (
          <Skeleton key={index} className="flex-1 rounded-sm" style={{ height: `${30 + ((index * 37) % 60)}%` }} />
        ))}
      </div>
    </div>
  )
}

export function OrderIntentsSection({ dashboard }: { dashboard?: DashboardData }) {
  const hasOrders = dashboard !== undefined && dashboard.totalOrderIntents > 0
  return (
    <Card>
      <CardHeader className="items-end">
        <div className="flex flex-col gap-1">
          <CardTitle>Pedidos iniciados</CardTitle>
          <p className="text-muted-foreground text-sm">Últimos {FREE_PLAN_METRICS_DAYS} días</p>
        </div>
        {dashboard ? (
          <p className="font-heading text-3xl font-bold tabular-nums">{dashboard.totalOrderIntents}</p>
        ) : (
          <Skeleton className="h-9 w-16" />
        )}
      </CardHeader>
      <CardContent>
        {!dashboard && <ChartSkeleton />}
        {dashboard && hasOrders && <OrderIntentsChart days={dashboard.dailyOrderIntents} />}
        {dashboard && !hasOrders && (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-10 text-center">
            <span aria-hidden className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full">
              <MessageCircle className="size-6" />
            </span>
            <p className="font-semibold">Aún no tienes pedidos iniciados</p>
            <p className="text-muted-foreground max-w-sm text-sm">
              Cuando un cliente arme su pedido en MITAY y abra tu WhatsApp, lo verás aquí.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
