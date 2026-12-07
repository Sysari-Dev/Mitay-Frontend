'use client'

import { useMemo, useState } from 'react'
import {
  countAccountsByStatus,
  searchCustomers,
  type AccountStatusFilter,
  type ManagedCustomer,
} from '@mitay/core/administration'

export function useCustomerList(customers: ManagedCustomer[]) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<AccountStatusFilter>('all')
  const visibleCustomers = useMemo(
    () => searchCustomers(customers, { query, status: statusFilter }),
    [customers, query, statusFilter],
  )
  const counts = useMemo(() => countAccountsByStatus(customers), [customers])
  const hasFilters = query.trim() !== '' || statusFilter !== 'all'

  function clearFilters() {
    setQuery('')
    setStatusFilter('all')
  }

  return {
    totalCount: customers.length,
    customers: visibleCustomers,
    counts,
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    hasFilters,
    clearFilters,
  }
}

export type CustomerListController = ReturnType<typeof useCustomerList>
