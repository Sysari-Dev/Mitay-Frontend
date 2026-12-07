import Link from 'next/link'
import { ArrowRight, Ban, Smartphone, UserPlus, UsersRound } from 'lucide-react'
import { CUSTOMER_STATS_WINDOW_DAYS, type CustomerStats } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { BreakdownList } from '@/modules/administration/presentation/dashboard/components/BreakdownList'
import { StatTile, StatTileSkeleton } from '@/modules/administration/presentation/dashboard/components/StatTile'
import { formatDistrictName, signInMethodLabels } from '@/modules/administration/presentation/shared/customerCopy'

const TILE_COUNT = 4

const windowLabel = `Últimos ${CUSTOMER_STATS_WINDOW_DAYS} días`

function CustomerStatsSkeleton() {
  return (
    <div aria-hidden className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: TILE_COUNT }, (_, index) => (
          <StatTileSkeleton key={index} />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-56 rounded-xl" />
      </div>
    </div>
  )
}

function CustomerStatsContent({ stats }: { stats: CustomerStats }) {
  if (stats.total === 0) {
    return (
      <EmptyState
        icon={<UsersRound />}
        title="Aún no hay clientes"
        description="Cuando alguien cree su cuenta en la app MITAY, aquí verás cuántos son, cómo ingresan y de dónde son."
      />
    )
  }
  const districtItems = stats.topDistricts.map((item) => ({
    key: item.districtName ?? 'unknown',
    label: formatDistrictName(item.districtName),
    count: item.count,
  }))
  if (stats.otherDistrictsCount > 0) {
    districtItems.push({ key: 'others', label: 'Otros distritos', count: stats.otherDistrictsCount })
  }
  return (
    <div className="flex flex-col gap-4">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Clientes" value={stats.total} hint="Cuentas creadas en la app" icon={UsersRound} />
        <StatTile label="Nuevos" value={stats.newInWindow} hint={windowLabel} icon={UserPlus} />
        <StatTile label="Activos" value={stats.activeInWindow} hint={`Usaron la app · ${windowLabel.toLowerCase()}`} icon={Smartphone} />
        <StatTile label="Suspendidos" value={stats.suspended} hint="No pueden usar la app" icon={Ban} />
      </dl>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-1">
              <CardTitle>Cómo ingresan</CardTitle>
              <CardDescription>Método con el que crearon su cuenta.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BreakdownList
              label="Clientes por método de ingreso"
              total={stats.total}
              items={stats.signInMethods.map((item) => ({
                key: item.method,
                label: signInMethodLabels[item.method],
                count: item.count,
              }))}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-1">
              <CardTitle>De dónde son</CardTitle>
              <CardDescription>Distrito que eligieron en la app.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BreakdownList label="Clientes por distrito" total={stats.total} items={districtItems} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function CustomerStatsSection({ stats }: { stats?: CustomerStats }) {
  return (
    <section aria-labelledby="customer-stats-title" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="customer-stats-title" className="text-lg font-semibold">
          Clientes de la app
        </h2>
        <Button asChild variant="link" color="neutral" size="sm">
          <Link href="/customers">
            Ver clientes
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
      {stats ? <CustomerStatsContent stats={stats} /> : <CustomerStatsSkeleton />}
    </section>
  )
}
