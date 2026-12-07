import { Suspense } from 'react'
import { CustomersBody } from '@/modules/administration/presentation/customers/CustomersBody'
import { CustomersContent } from '@/modules/administration/presentation/customers/CustomersContent'

export function CustomersView() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<CustomersBody />}>
        <CustomersContent />
      </Suspense>
    </div>
  )
}
