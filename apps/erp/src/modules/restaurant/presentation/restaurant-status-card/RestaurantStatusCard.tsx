'use client'

import Image from 'next/image'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'
import { useRestaurantOpenStatus } from '@/modules/restaurant/presentation/restaurant-status-card/hooks/useRestaurantOpenStatus'
import { getBrandStyle, getRestaurantInitials } from '@/modules/restaurant/presentation/shared/brandStyle'
import { restaurantProfileFixture } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'
import { getOpenStatusLabel, openStateDotClassNames } from '@/modules/restaurant/presentation/shared/openStatusLabel'

export function RestaurantStatusCard() {
  const profile = restaurantProfileFixture
  const status = useRestaurantOpenStatus(profile)
  const statusLabel = status ? getOpenStatusLabel(status) : null

  return (
    <section
      aria-label="Estado de tu local"
      title={statusLabel ? `${profile.tradeName} · ${statusLabel}` : profile.tradeName}
      className="bg-card border-sidebar-border flex flex-col rounded-xl border p-3 group-data-[state=collapsed]/sidebar:items-center group-data-[state=collapsed]/sidebar:border-transparent group-data-[state=collapsed]/sidebar:bg-transparent group-data-[state=collapsed]/sidebar:p-0"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="relative shrink-0">
          <span
            style={getBrandStyle(profile.brandColor)}
            className="bg-brand text-brand-foreground font-heading relative flex size-10 items-center justify-center overflow-hidden rounded-xl text-sm font-extrabold"
          >
            {profile.logoUrl ? (
              <Image src={profile.logoUrl} alt="" fill unoptimized sizes="40px" className="object-cover" />
            ) : (
              <span aria-hidden>{getRestaurantInitials(profile.tradeName)}</span>
            )}
          </span>
          <span
            aria-hidden
            className={cn(
              'ring-card absolute -right-0.5 -bottom-0.5 size-3 rounded-full ring-2 group-data-[state=collapsed]/sidebar:ring-sidebar',
              status ? openStateDotClassNames[status.state] : 'bg-muted',
            )}
          />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5 group-data-[state=collapsed]/sidebar:sr-only">
          <span className="truncate text-sm font-semibold">{profile.tradeName}</span>
          {statusLabel ? (
            <span role="status" className="text-muted-foreground truncate text-xs">
              {statusLabel}
            </span>
          ) : (
            <Skeleton className="h-4 w-28" />
          )}
        </div>
      </div>
    </section>
  )
}
