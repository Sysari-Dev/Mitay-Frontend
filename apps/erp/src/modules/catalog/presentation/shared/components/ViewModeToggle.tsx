'use client'

import { LayoutGrid, List } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { cn } from '@mitay/ui/lib/utils'
import type { ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

type ViewModeToggleProps = {
  value: ViewMode
  onChange: (mode: ViewMode) => void
  className?: string
}

const options = [
  { mode: 'grid', label: 'Grilla', icon: LayoutGrid },
  { mode: 'list', label: 'Lista', icon: List },
] as const

export function ViewModeToggle({ value, onChange, className }: ViewModeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Ver platos como"
      className={cn('bg-muted inline-flex h-11 shrink-0 items-center gap-1 rounded-lg p-1', className)}
    >
      {options.map((option) => {
        const isActive = value === option.mode
        return (
          <Button
            key={option.mode}
            variant="ghost"
            color="neutral"
            size="sm"
            aria-pressed={isActive}
            aria-label={option.label}
            onClick={() => onChange(option.mode)}
            className={cn(
              'h-9 min-w-9 px-2.5 sm:px-3',
              isActive ? 'bg-background text-foreground hover:bg-background shadow-sm' : 'text-muted-foreground',
            )}
          >
            <option.icon aria-hidden />
            <span className="hidden sm:inline">{option.label}</span>
          </Button>
        )
      })}
    </div>
  )
}
