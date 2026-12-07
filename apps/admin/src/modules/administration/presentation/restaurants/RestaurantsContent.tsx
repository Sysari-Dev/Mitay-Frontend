'use client'

import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { RestaurantsBody } from '@/modules/administration/presentation/restaurants/RestaurantsBody'
import { useRestaurantList } from '@/modules/administration/presentation/restaurants/hooks/useRestaurantList'
import { managedRestaurantsFixture } from '@/modules/administration/presentation/shared/fixtures/managedRestaurantsFixture'

export function RestaurantsContent() {
  const status = usePreviewState()
  const list = useRestaurantList(status === 'empty' ? [] : managedRestaurantsFixture)
  if (status === 'loading') return <RestaurantsBody />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar los restaurantes" />
  }
  return <RestaurantsBody list={list} />
}
