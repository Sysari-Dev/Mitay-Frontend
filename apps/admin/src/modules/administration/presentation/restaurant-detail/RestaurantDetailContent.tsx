'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { SearchX } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import {
  RestaurantDetailBody,
  RestaurantDetailSkeleton,
} from '@/modules/administration/presentation/restaurant-detail/RestaurantDetailBody'
import { managedRestaurantsFixture } from '@/modules/administration/presentation/shared/fixtures/managedRestaurantsFixture'

export function RestaurantDetailContent() {
  const { id } = useParams<{ id: string }>()
  const status = usePreviewState()
  const restaurant = status === 'empty' ? undefined : managedRestaurantsFixture.find((item) => item.id === id)
  if (status === 'loading') return <RestaurantDetailSkeleton />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar el restaurante" />
  }
  if (!restaurant) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="No encontramos este restaurante"
        description="Puede que el enlace esté mal escrito o que el restaurante ya no exista."
        action={
          <Button asChild variant="outline" color="neutral">
            <Link href="/restaurants">Ver todos los restaurantes</Link>
          </Button>
        }
      />
    )
  }
  return <RestaurantDetailBody key={restaurant.id} initialRestaurant={restaurant} />
}
