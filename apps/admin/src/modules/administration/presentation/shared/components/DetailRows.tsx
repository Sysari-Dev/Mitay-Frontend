import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export type DetailRow = {
  label: string
  icon: LucideIcon
  value: ReactNode
}

export function DetailRows({ rows }: { rows: DetailRow[] }) {
  return (
    <dl className="divide-border flex flex-col divide-y">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4">
          <dt className="text-muted-foreground text-sm sm:w-36 sm:shrink-0">{row.label}</dt>
          <dd className="flex min-w-0 items-center gap-2 text-sm font-medium">
            <row.icon aria-hidden className="text-muted-foreground size-4 shrink-0" />
            <span className="min-w-0 break-words">{row.value}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

export const detailLinkClassName =
  'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:ring-ring rounded-sm outline-none focus-visible:ring-2'
