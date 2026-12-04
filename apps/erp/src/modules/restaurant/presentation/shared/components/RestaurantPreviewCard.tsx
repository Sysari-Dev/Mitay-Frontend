'use client'

import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { getRestaurantOpenStatus } from '@mitay/core/restaurant'
import { Card } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'
import { getBrandStyle, getRestaurantInitials } from '@/modules/restaurant/presentation/shared/brandStyle'
import type { RestaurantProfile } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'
import { getOpenStatusLabel, openStateDotClassNames } from '@/modules/restaurant/presentation/shared/openStatusLabel'

function RestaurantPreviewCardSkeleton() {
  return (
    <Card aria-hidden className="overflow-hidden">
      <Skeleton className="h-24 rounded-none" />
      <div className="flex flex-col gap-3 px-5 pb-5">
        <Skeleton className="border-card -mt-8 size-16 rounded-2xl border-4" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-36" />
        </div>
        <Skeleton className="h-6 w-40 rounded-full" />
      </div>
    </Card>
  )
}

export function RestaurantPreviewCard({ profile }: { profile?: RestaurantProfile }) {
  if (!profile) return <RestaurantPreviewCardSkeleton />
  const status = getRestaurantOpenStatus(profile, new Date())
  return (
    <Card style={getBrandStyle(profile.brandColor)} className="overflow-hidden">
      <div className="bg-brand/15 dark:from-brand/45 dark:to-brand/15 relative h-24 dark:bg-transparent dark:bg-linear-to-br">
        {profile.bannerUrl && (
          <Image src={profile.bannerUrl} alt="" fill unoptimized sizes="320px" className="object-cover" />
        )}
      </div>
      <div className="flex flex-col gap-3 px-5 pb-5">
        <div className="bg-brand text-brand-foreground border-card font-heading relative -mt-8 flex size-16 items-center justify-center overflow-hidden rounded-2xl border-4 text-xl font-extrabold">
          {profile.logoUrl ? (
            <Image src={profile.logoUrl} alt={`Logo de ${profile.tradeName}`} fill unoptimized sizes="64px" className="object-cover" />
          ) : (
            getRestaurantInitials(profile.tradeName)
          )}
        </div>
        <div className="flex flex-col gap-0.5">
          <h3 className="text-lg leading-snug font-bold">{profile.tradeName}</h3>
          {profile.slogan && <p className="text-muted-foreground text-sm">{profile.slogan}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
              status.state === 'open' ? 'bg-success/15' : 'bg-muted',
            )}
          >
            <span
              aria-hidden
              className={cn('size-2 rounded-full', openStateDotClassNames[status.state])}
            />
            {getOpenStatusLabel(status)}
          </span>
          <span className="text-muted-foreground inline-flex items-center gap-1">
            <MapPin aria-hidden className="size-3.5" />
            {profile.district.name}
          </span>
        </div>
      </div>
    </Card>
  )
}
