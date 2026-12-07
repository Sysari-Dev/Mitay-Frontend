export type BreakdownItem = {
  key: string
  label: string
  count: number
}

const percentFormatter = new Intl.NumberFormat('es-PE', { style: 'percent', maximumFractionDigits: 0 })

export function BreakdownList({ label, items, total }: { label: string; items: BreakdownItem[]; total: number }) {
  return (
    <ul aria-label={label} className="flex flex-col gap-4">
      {items.map((item) => {
        const share = total === 0 ? 0 : item.count / total
        return (
          <li key={item.key} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">{item.label}</span>
              <span className="shrink-0 tabular-nums">
                <span className="font-semibold">{item.count}</span>
                <span className="text-muted-foreground"> · {percentFormatter.format(share)}</span>
              </span>
            </div>
            <div aria-hidden className="bg-muted h-2 overflow-hidden rounded-full">
              <div className="bg-primary h-full rounded-full" style={{ width: `${share * 100}%` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
