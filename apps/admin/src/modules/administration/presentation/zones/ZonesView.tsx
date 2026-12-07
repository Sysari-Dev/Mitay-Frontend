import { Suspense } from 'react'
import { ZonesBody } from '@/modules/administration/presentation/zones/ZonesBody'
import { ZonesContent } from '@/modules/administration/presentation/zones/ZonesContent'

export function ZonesView() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<ZonesBody />}>
        <ZonesContent />
      </Suspense>
    </div>
  )
}
