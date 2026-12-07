'use client'

import type { ReactNode } from 'react'
import { ChevronRight, EyeOff } from 'lucide-react'
import type { ZoneLevel } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Switch } from '@mitay/ui/atoms/switch'
import { cn } from '@mitay/ui/lib/utils'
import { zoneLevelLabels } from '@/modules/administration/presentation/zones/zoneCopy'

const levelIndentClassNames: Record<ZoneLevel, string> = {
  region: 'pl-2 sm:pl-3',
  province: 'pl-6 sm:pl-10',
  district: 'pl-10 sm:pl-18',
}

type ZoneRowProps = {
  level: ZoneLevel
  name: string
  ubigeoCode: string
  details: string
  hiddenReason?: string
  isActive: boolean
  onActiveChange: (isActive: boolean) => void
  expansion?: {
    isExpanded: boolean
    onToggle: () => void
    controlsId: string
  }
  actions?: ReactNode
}

export function ZoneRow({ level, name, ubigeoCode, details, hiddenReason, isActive, onActiveChange, expansion, actions }: ZoneRowProps) {
  return (
    <div className={cn('flex items-center gap-2 py-3 pr-3 sm:gap-3 sm:pr-4', levelIndentClassNames[level])}>
      {expansion ? (
        <Button
          variant="ghost"
          color="neutral"
          size="icon-sm"
          aria-expanded={expansion.isExpanded}
          aria-controls={expansion.controlsId}
          aria-label={`${expansion.isExpanded ? 'Contraer' : 'Expandir'} ${zoneLevelLabels[level].toLowerCase()} ${name}`}
          onClick={expansion.onToggle}
        >
          <ChevronRight
            className={cn(
              'transition-transform duration-200 motion-reduce:transition-none',
              expansion.isExpanded && 'rotate-90',
            )}
          />
        </Button>
      ) : (
        <span aria-hidden className="size-8 shrink-0" />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className={cn('truncate', level === 'region' ? 'font-semibold' : 'font-medium')}>{name}</span>
          <span className="text-muted-foreground shrink-0 font-mono text-xs">{ubigeoCode}</span>
        </div>
        <span className="text-muted-foreground text-sm">{details}</span>
        {hiddenReason && (
          <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
            <EyeOff aria-hidden className="size-3.5 shrink-0" />
            {hiddenReason}
          </span>
        )}
      </div>
      {actions}
      <Switch
        checked={isActive}
        onCheckedChange={onActiveChange}
        aria-label={`${zoneLevelLabels[level]} ${name} activa`}
      />
    </div>
  )
}
