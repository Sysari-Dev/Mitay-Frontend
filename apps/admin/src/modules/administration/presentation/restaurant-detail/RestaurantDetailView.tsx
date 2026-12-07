import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { RestaurantDetailContent } from '@/modules/administration/presentation/restaurant-detail/RestaurantDetailContent'
import { RestaurantDetailSkeleton } from '@/modules/administration/presentation/restaurant-detail/RestaurantDetailBody'

export function RestaurantDetailView() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Button asChild variant="link" color="neutral" size="sm" className="self-start">
        <Link href="/restaurants">
          <ArrowLeft aria-hidden />
          Restaurantes
        </Link>
      </Button>
      <Suspense fallback={<RestaurantDetailSkeleton />}>
        <RestaurantDetailContent />
      </Suspense>
    </div>
  )
}
