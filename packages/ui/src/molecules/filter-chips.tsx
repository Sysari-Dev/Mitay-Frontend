'use client'

import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'

type FilterChipProps = {
  label: string
  count?: number
  isActive: boolean
  onClick: () => void
}

function FilterChip({ label, count, isActive, onClick }: FilterChipProps) {
  return (
    <Button
      variant="outline"
      color="neutral"
      size="sm"
      aria-pressed={isActive}
      onClick={onClick}
      className="aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:hover:bg-foreground/90 aria-pressed:hover:text-background h-9 rounded-full px-3.5"
    >
      {label}
      {count !== undefined && (
        <span className={cn('tabular-nums', isActive ? 'opacity-70' : 'text-muted-foreground')}>{count}</span>
      )}
    </Button>
  )
}

type FilterChipOption<TValue extends string> = {
  value: TValue
  label: string
  count?: number
}

type FilterChipGroupProps<TValue extends string> = {
  label: string
  options: FilterChipOption<TValue>[]
  value: TValue
  onValueChange: (value: TValue) => void
  className?: string
}

const filterChipGroupClassName = 'flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]'

function FilterChipGroup<TValue extends string>({ label, options, value, onValueChange, className }: FilterChipGroupProps<TValue>) {
  return (
    <div role="group" aria-label={label} className={cn(filterChipGroupClassName, className)}>
      {options.map((option) => (
        <FilterChip
          key={option.value}
          label={option.label}
          count={option.count}
          isActive={option.value === value}
          onClick={() => onValueChange(option.value)}
        />
      ))}
    </div>
  )
}

function FilterChipGroupSkeleton({ count, className }: { count: number; className?: string }) {
  return (
    <div aria-hidden className={cn('flex gap-2', className)}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="h-9 w-24 rounded-full" />
      ))}
    </div>
  )
}

export {
  FilterChip,
  FilterChipGroup,
  FilterChipGroupSkeleton,
  filterChipGroupClassName,
  type FilterChipGroupProps,
  type FilterChipOption,
  type FilterChipProps,
}
