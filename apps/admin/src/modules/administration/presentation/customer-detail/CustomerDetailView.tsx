import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { CustomerDetailSkeleton } from '@/modules/administration/presentation/customer-detail/CustomerDetailBody'
import { CustomerDetailContent } from '@/modules/administration/presentation/customer-detail/CustomerDetailContent'

export function CustomerDetailView() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Button asChild variant="link" color="neutral" size="sm" className="self-start">
        <Link href="/customers">
          <ArrowLeft aria-hidden />
          Clientes
        </Link>
      </Button>
      <Suspense fallback={<CustomerDetailSkeleton />}>
        <CustomerDetailContent />
      </Suspense>
    </div>
  )
}
