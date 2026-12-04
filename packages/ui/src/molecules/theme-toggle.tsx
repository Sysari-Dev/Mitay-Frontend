'use client'

import { useSyncExternalStore } from 'react'
import { MoonIcon, SunIcon } from 'lucide-react'

import { applyTheme, isDarkThemeActive, subscribeToThemeChange } from '@mitay/ui/lib/theme'
import { cn } from '@mitay/ui/lib/utils'

type ThemeToggleProps = {
  className?: string
}

function ThemeToggle({ className }: ThemeToggleProps) {
  const isDark = useSyncExternalStore(subscribeToThemeChange, isDarkThemeActive, () => false)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Modo oscuro"
      title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      onClick={() => applyTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'bg-muted ring-border focus-visible:outline-ring relative inline-flex h-10 w-18 shrink-0 cursor-pointer items-center rounded-full p-1 ring-1 transition-colors ring-inset focus-visible:outline-2 focus-visible:outline-offset-2',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'bg-card ring-border absolute top-1 left-1 size-8 rounded-full shadow-sm ring-1 transition-transform duration-200 ease-out motion-reduce:transition-none',
          isDark && 'translate-x-8',
        )}
      />
      <span aria-hidden className="relative grid size-8 place-items-center">
        <SunIcon className={cn('size-4 transition-colors', isDark ? 'text-muted-foreground' : 'text-primary')} />
      </span>
      <span aria-hidden className="relative grid size-8 place-items-center">
        <MoonIcon className={cn('size-4 transition-colors', isDark ? 'text-primary' : 'text-muted-foreground')} />
      </span>
    </button>
  )
}

export { ThemeToggle, type ThemeToggleProps }
