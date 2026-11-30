import { cn } from '@mitay/ui/lib/utils'

type FilterChipProps = {
  label: string
  count: number
  isActive: boolean
  onClick: () => void
}

export function FilterChip({ label, count, isActive, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={cn(
        'focus-visible:ring-ring inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2',
        isActive
          ? 'border-foreground bg-foreground text-background'
          : 'border-border bg-background text-foreground hover:bg-accent',
      )}
    >
      {label}
      <span className={cn('tabular-nums', isActive ? 'opacity-70' : 'text-muted-foreground')}>{count}</span>
    </button>
  )
}
