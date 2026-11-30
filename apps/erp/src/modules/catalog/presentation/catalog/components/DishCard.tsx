'use client'

import Image from 'next/image'
import { UtensilsCrossed } from 'lucide-react'
import type { Dish } from '@mitay/core/catalog'
import { Switch } from '@mitay/ui/atoms/switch'
import { cn } from '@mitay/ui/lib/utils'
import { formatPEN } from '@mitay/utils'
import { DishActionsMenu } from '@/modules/catalog/presentation/catalog/components/DishActionsMenu'

type DishCardProps = {
  dish: Dish
  onToggleAvailability: (dishId: string, isAvailable: boolean) => void
  onDelete: (dishId: string) => void
}

export function DishCard({ dish, onToggleAvailability, onDelete }: DishCardProps) {
  return (
    <li className="bg-card border-border relative flex flex-col overflow-hidden rounded-xl border">
      <div
        className={cn(
          'bg-muted text-muted-foreground relative flex aspect-video items-center justify-center',
          !dish.isAvailable && 'opacity-60 grayscale',
        )}
      >
        {dish.imageUrl ? (
          <Image
            src={dish.imageUrl}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
          />
        ) : (
          <UtensilsCrossed aria-hidden className="size-6" />
        )}
      </div>
      {!dish.isAvailable && (
        <span className="bg-background text-foreground absolute top-2 left-2 rounded-full px-2 py-0.5 text-xs font-medium shadow-sm">
          Agotado
        </span>
      )}
      <DishActionsMenu
        dish={dish}
        onDelete={onDelete}
        triggerClassName="bg-background/90 hover:bg-background absolute top-1.5 right-1.5 shadow-sm backdrop-blur"
      />
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex flex-col gap-0.5">
          <h3
            title={dish.name}
            className={cn('line-clamp-2 font-sans text-sm leading-snug font-semibold', !dish.isAvailable && 'text-muted-foreground')}
          >
            {dish.name}
          </h3>
          {dish.description && (
            <p title={dish.description} className="text-muted-foreground line-clamp-2 hidden text-xs sm:block">
              {dish.description}
            </p>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <p className="text-sm font-semibold tabular-nums">{formatPEN(dish.priceCents)}</p>
          <Switch
            checked={dish.isAvailable}
            onCheckedChange={(checked) => onToggleAvailability(dish.id, checked)}
            aria-label={`${dish.name}: ${dish.isAvailable ? 'disponible' : 'agotado'}`}
          />
        </div>
      </div>
    </li>
  )
}
