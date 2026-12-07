'use client'

import type { CustomerListController } from '@/modules/administration/presentation/customers/hooks/useCustomerList'
import { AccountFilters, AccountFiltersSkeleton } from '@/modules/administration/presentation/shared/components/AccountFilters'

export function CustomerFiltersSection({ list }: { list?: CustomerListController }) {
  if (!list) return <AccountFiltersSkeleton />
  return (
    <AccountFilters
      searchLabel="Buscar cliente"
      searchPlaceholder="Buscar por nombre o correo"
      query={list.query}
      onQueryChange={list.setQuery}
      statusFilter={list.statusFilter}
      onStatusFilterChange={list.setStatusFilter}
      counts={list.counts}
    />
  )
}
