import type { LucideIcon } from 'lucide-react'
import { Skeleton } from '@mitay/ui/atoms/skeleton'

const tileClassName = 'bg-card border-border flex flex-col gap-2 rounded-xl border p-4'

type StatTileProps = {
  label: string
  value: number
  hint: string
  icon: LucideIcon
}

const numberFormatter = new Intl.NumberFormat('es-PE')

export function StatTile({ label, value, hint, icon: Icon }: StatTileProps) {
  return (
    <div className={tileClassName}>
      <dt className="text-muted-foreground flex items-center gap-2 text-sm">
        <Icon aria-hidden className="size-4 shrink-0" />
        {label}
      </dt>
      <dd className="flex flex-col gap-0.5">
        <span className="text-2xl font-bold tracking-tight tabular-nums">{numberFormatter.format(value)}</span>
        <span className="text-muted-foreground text-xs">{hint}</span>
      </dd>
    </div>
  )
}

export function StatTileSkeleton() {
  return (
    <div aria-hidden className={tileClassName}>
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-8 w-12" />
      <Skeleton className="h-4 w-28" />
    </div>
  )
}
