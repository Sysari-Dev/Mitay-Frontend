'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { SearchX } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import {
  CustomerDetailBody,
  CustomerDetailSkeleton,
} from '@/modules/administration/presentation/customer-detail/CustomerDetailBody'
import { managedCustomersFixture } from '@/modules/administration/presentation/shared/fixtures/managedCustomersFixture'

export function CustomerDetailContent() {
  const { id } = useParams<{ id: string }>()
  const status = usePreviewState()
  const customer = status === 'empty' ? undefined : managedCustomersFixture.find((item) => item.id === id)
  if (status === 'loading') return <CustomerDetailSkeleton />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar el cliente" />
  }
  if (!customer) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="No encontramos este cliente"
        description="Puede que el enlace esté mal escrito o que la cuenta ya no exista."
        action={
          <Button asChild variant="outline" color="neutral">
            <Link href="/customers">Ver todos los clientes</Link>
          </Button>
        }
      />
    )
  }
  return <CustomerDetailBody key={customer.id} initialCustomer={customer} />
}
