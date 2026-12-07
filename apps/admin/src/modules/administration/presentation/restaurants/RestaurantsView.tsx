import { Suspense } from 'react'
import { RestaurantsBody } from '@/modules/administration/presentation/restaurants/RestaurantsBody'
import { RestaurantsContent } from '@/modules/administration/presentation/restaurants/RestaurantsContent'

export function RestaurantsView() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<RestaurantsBody />}>
        <RestaurantsContent />
      </Suspense>
    </div>
  )
}
