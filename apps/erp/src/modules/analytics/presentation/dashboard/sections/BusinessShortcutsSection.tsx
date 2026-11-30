import type { ReactNode } from 'react'
import Link from 'next/link'
import { BookOpen, ChevronRight, Megaphone } from 'lucide-react'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import type { DashboardData } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'

function plural(count: number, singular: string, pluralForm: string) {
  return `${count} ${count === 1 ? singular : pluralForm}`
}

function ShortcutCard({ href, icon, title, detail }: { href: string; icon: ReactNode; title: string; detail: string }) {
  return (
    <li>
      <Link
        href={href}
        className="bg-card border-border hover:bg-accent focus-visible:ring-ring flex min-h-20 items-center gap-4 rounded-xl border p-4 transition-colors outline-none focus-visible:ring-2 motion-reduce:transition-none"
      >
        <span aria-hidden className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full [&_svg]:size-5">
          {icon}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-semibold">{title}</span>
          <span className="text-muted-foreground truncate text-sm">{detail}</span>
        </span>
        <ChevronRight aria-hidden className="text-muted-foreground size-5 shrink-0" />
      </Link>
    </li>
  )
}

export function BusinessShortcutsSection({ dashboard }: { dashboard?: DashboardData }) {
  if (!dashboard) {
    return (
      <div aria-hidden className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-20 rounded-xl" />
        <Skeleton className="h-20 rounded-xl" />
      </div>
    )
  }
  const dishes = plural(dashboard.dishCount, 'plato', 'platos')
  const soldOut = dashboard.soldOutDishCount > 0 ? ` · ${plural(dashboard.soldOutDishCount, 'agotado', 'agotados')}` : ''
  const campaigns =
    dashboard.activeCampaignCount + dashboard.scheduledCampaignCount === 0
      ? 'Sin campañas en curso'
      : [
          dashboard.activeCampaignCount > 0 && plural(dashboard.activeCampaignCount, 'activa', 'activas'),
          dashboard.scheduledCampaignCount > 0 && plural(dashboard.scheduledCampaignCount, 'programada', 'programadas'),
        ]
          .filter(Boolean)
          .join(' · ')
  return (
    <ul aria-label="Tu negocio" className="grid gap-4 sm:grid-cols-2">
      <ShortcutCard href="/catalog" icon={<BookOpen />} title="Mi carta" detail={`${dishes}${soldOut}`} />
      <ShortcutCard href="/campaigns" icon={<Megaphone />} title="Campañas" detail={campaigns} />
    </ul>
  )
}
