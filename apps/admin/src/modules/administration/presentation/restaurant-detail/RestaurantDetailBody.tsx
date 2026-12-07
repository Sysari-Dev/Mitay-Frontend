'use client'

import { getRestaurantAccountStatus, type ManagedRestaurant } from '@mitay/core/administration'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { useRestaurantModeration } from '@/modules/administration/presentation/restaurant-detail/hooks/useRestaurantModeration'
import { RestaurantInfoSection } from '@/modules/administration/presentation/restaurant-detail/sections/RestaurantInfoSection'
import { RestaurantOwnerSection } from '@/modules/administration/presentation/restaurant-detail/sections/RestaurantOwnerSection'
import { RestaurantStatusSection } from '@/modules/administration/presentation/restaurant-detail/sections/RestaurantStatusSection'
import { RestaurantStatusBadge } from '@/modules/administration/presentation/shared/components/RestaurantStatusBadge'

const SKELETON_CARD_HEIGHTS = ['h-56', 'h-44', 'h-36']

export function RestaurantDetailSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-6">
      <span role="status" className="sr-only">
        Cargando restaurante
      </span>
      <div aria-hidden className="flex flex-col gap-2">
        <Skeleton className="h-9 w-72 max-w-full" />
        <Skeleton className="h-5 w-40" />
      </div>
      {SKELETON_CARD_HEIGHTS.map((height) => (
        <Skeleton key={height} aria-hidden className={`${height} w-full rounded-xl`} />
      ))}
    </div>
  )
}

export function RestaurantDetailBody({ initialRestaurant }: { initialRestaurant: ManagedRestaurant }) {
  const moderation = useRestaurantModeration(initialRestaurant)
  const { restaurant } = moderation
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{restaurant.name}</h1>
          <RestaurantStatusBadge status={getRestaurantAccountStatus(restaurant)} />
        </div>
        <p className="text-muted-foreground">{restaurant.districtName}</p>
      </header>
      <RestaurantInfoSection restaurant={restaurant} />
      <RestaurantOwnerSection owner={restaurant.owner} />
      <RestaurantStatusSection moderation={moderation} />
    </div>
  )
}
