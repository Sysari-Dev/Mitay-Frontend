'use client'

import { SearchX, UsersRound } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { DataList, DataListSkeleton } from '@mitay/ui/organisms/data-list'
import {
  CustomerListItem,
  customerListColumns,
  customerListGridClassName,
} from '@/modules/administration/presentation/customers/components/CustomerListItem'
import type { CustomerListController } from '@/modules/administration/presentation/customers/hooks/useCustomerList'

export function CustomerListSection({ list }: { list?: CustomerListController }) {
  if (!list) return <DataListSkeleton columns={customerListColumns} gridClassName={customerListGridClassName} />
  if (list.totalCount === 0) {
    return (
      <EmptyState
        icon={<UsersRound />}
        title="Aún no hay clientes"
        description="Cuando alguien cree su cuenta en la app MITAY, aparecerá aquí."
      />
    )
  }
  if (list.customers.length === 0) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="Ningún cliente coincide"
        description="Prueba con otro nombre o correo, o quita el filtro de estado."
        action={
          <Button variant="outline" color="neutral" onClick={list.clearFilters}>
            Limpiar filtros
          </Button>
        }
      />
    )
  }
  return (
    <DataList label="Clientes" columns={customerListColumns} gridClassName={customerListGridClassName}>
      {list.customers.map((customer) => (
        <CustomerListItem key={customer.id} customer={customer} />
      ))}
    </DataList>
  )
}
