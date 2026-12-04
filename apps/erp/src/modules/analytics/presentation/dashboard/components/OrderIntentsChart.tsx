'use client'

import { useState } from 'react'
import { getMaxOrderIntents, type DailyOrderIntents } from '@mitay/core/analytics'
import { dateKeyToUtcDate } from '@mitay/core/shared-kernel'
import { cn } from '@mitay/ui/lib/utils'

const dayFormatter = new Intl.DateTimeFormat('es-PE', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
const axisFormatter = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', timeZone: 'UTC' })

function formatCount(count: number) {
  return count === 1 ? '1 pedido' : `${count} pedidos`
}

export function OrderIntentsChart({ days }: { days: readonly DailyOrderIntents[] }) {
  const lastIndex = days.length - 1
  const [activeIndex, setActiveIndex] = useState(lastIndex)
  const maxCount = Math.max(getMaxOrderIntents(days), 1)
  const active = days[activeIndex] ?? days[lastIndex]
  const labelFor = (index: number) => {
    if (index === lastIndex) return 'Hoy'
    const label = dayFormatter.format(dateKeyToUtcDate(days[index]!.date))
    return label.charAt(0).toLocaleUpperCase('es-PE') + label.slice(1)
  }
  return (
    <div className="flex flex-col gap-3">
      <p aria-live="polite" className="text-sm">
        <span className="text-muted-foreground">{labelFor(activeIndex)}</span>
        <span className="text-muted-foreground"> · </span>
        <span className="font-semibold tabular-nums">{active ? formatCount(active.count) : ''}</span>
      </p>
      <div
        role="group"
        aria-label="Pedidos iniciados por día"
        className="flex h-40 items-end gap-0.5 sm:h-48 sm:gap-1"
        onMouseLeave={() => setActiveIndex(lastIndex)}
      >
        {days.map((day, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={day.date}
              type="button"
              aria-label={`${labelFor(index)}: ${formatCount(day.count)}`}
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className="focus-visible:ring-ring group flex h-full min-w-0 flex-1 cursor-pointer items-end rounded-sm outline-none focus-visible:ring-2"
            >
              <span
                aria-hidden
                className={cn(
                  'w-full rounded-t-sm transition-[opacity,height] duration-200 motion-reduce:transition-none',
                  day.count === 0 ? 'bg-muted h-0.5' : 'bg-chart-1',
                  day.count > 0 && (isActive ? 'opacity-100' : 'opacity-55 group-hover:opacity-80 dark:opacity-70 dark:group-hover:opacity-90'),
                )}
                style={day.count === 0 ? undefined : { height: `${(day.count / maxCount) * 100}%` }}
              />
            </button>
          )
        })}
      </div>
      <div aria-hidden className="text-muted-foreground flex justify-between text-xs">
        <span>{days[0] ? axisFormatter.format(dateKeyToUtcDate(days[0].date)) : ''}</span>
        <span>Hoy</span>
      </div>
    </div>
  )
}
