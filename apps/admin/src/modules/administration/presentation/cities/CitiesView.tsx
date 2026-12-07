import { Suspense } from 'react'
import { CitiesBody } from '@/modules/administration/presentation/cities/CitiesBody'
import { CitiesContent } from '@/modules/administration/presentation/cities/CitiesContent'

export function CitiesView() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<CitiesBody />}>
        <CitiesContent />
      </Suspense>
    </div>
  )
}
