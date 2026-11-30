'use client'

import { useId } from 'react'
import Image from 'next/image'
import { UtensilsCrossed } from 'lucide-react'
import type { Dish } from '@mitay/core/catalog'
import { Switch } from '@mitay/ui/atoms/switch'
import { cn } from '@mitay/ui/lib/utils'
import { formatPEN } from '@mitay/utils'
import { DishActionsMenu } from '@/modules/catalog/presentation/catalog/components/DishActionsMenu'

type DishRowProps = {
  dish: Dish
  onToggleAvailability: (dishId: string, isAvailable: boolean) => void
  onDelete: (dishId: string) => void
}

export function DishRow({ dish, onToggleAvailability, onDelete }: DishRowProps) {
  const switchId = useId()
  const price = formatPEN(dish.priceCents)
  return (
    <li className="flex items-start gap-3 py-4 first:pt-0 last:pb-0 sm:items-center sm:gap-4">
      <div
        className={cn(
          'bg-muted text-muted-foreground relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg sm:size-16',
          !dish.isAvailable && 'opacity-60 grayscale',
        )}
      >
        {dish.imageUrl ? (
          <Image src={dish.imageUrl} alt="" fill unoptimized sizes="64px" className="object-cover" />
        ) : (
          <UtensilsCrossed aria-hidden className="size-5" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className={cn('font-sans text-sm font-semibold', !dish.isAvailable && 'text-muted-foreground')}>
              {dish.name}
            </h3>
            {!dish.isAvailable && (
              <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-xs font-medium">Agotado</span>
            )}
          </div>
          {dish.description && <p className="text-muted-foreground line-clamp-2 text-sm">{dish.description}</p>}
        </div>
        <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-4">
          <p className="text-sm font-semibold tabular-nums sm:w-24 sm:text-right">{price}</p>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <div className="flex items-center gap-2">
              <Switch
                id={switchId}
                checked={dish.isAvailable}
                onCheckedChange={(checked) => onToggleAvailability(dish.id, checked)}
                aria-label={`${dish.name}: ${dish.isAvailable ? 'disponible' : 'agotado'}`}
              />
              <label htmlFor={switchId} className="text-muted-foreground hidden w-16 cursor-pointer text-xs lg:block">
                {dish.isAvailable ? 'Disponible' : 'Agotado'}
              </label>
            </div>
            <DishActionsMenu dish={dish} onDelete={onDelete} />
          </div>
        </div>
      </div>
    </li>
  )
}
