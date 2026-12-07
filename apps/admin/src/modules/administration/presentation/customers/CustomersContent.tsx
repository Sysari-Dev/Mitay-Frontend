'use client'

import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { CustomersBody } from '@/modules/administration/presentation/customers/CustomersBody'
import { useCustomerList } from '@/modules/administration/presentation/customers/hooks/useCustomerList'
import { managedCustomersFixture } from '@/modules/administration/presentation/shared/fixtures/managedCustomersFixture'

export function CustomersContent() {
  const status = usePreviewState()
  const list = useCustomerList(status === 'empty' ? [] : managedCustomersFixture)
  if (status === 'loading') return <CustomersBody />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar los clientes" />
  }
  return <CustomersBody list={list} />
}
