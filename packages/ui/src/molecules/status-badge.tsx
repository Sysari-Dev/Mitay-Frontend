import type { ReactNode } from 'react'

import { cn } from '@mitay/ui/lib/utils'

type StatusBadgeTone = 'success' | 'info' | 'warning' | 'destructive' | 'neutral'

const dotClassNames: Record<StatusBadgeTone, string> = {
  success: 'bg-success',
  info: 'bg-info',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  neutral: 'bg-muted-foreground',
}

type StatusBadgeProps = {
  tone: StatusBadgeTone
  children: ReactNode
  className?: string
}

function StatusBadge({ tone, children, className }: StatusBadgeProps) {
  return (
    <span
      data-slot="status-badge"
      className={cn(
        'bg-background text-foreground border-border inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap',
        className,
      )}
    >
      <span aria-hidden className={cn('size-2 shrink-0 rounded-full', dotClassNames[tone])} />
      {children}
    </span>
  )
}

export { StatusBadge, type StatusBadgeProps, type StatusBadgeTone }
