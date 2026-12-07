'use client'

import { useMemo } from 'react'
import { summarizeCustomers, type ManagedCustomer } from '@mitay/core/administration'
import { toDateKey } from '@mitay/core/shared-kernel'

export function useDashboardStats(customers: ManagedCustomer[]) {
  const customerStats = useMemo(() => summarizeCustomers(customers, toDateKey(new Date())), [customers])
  return { customerStats }
}

export type DashboardStats = ReturnType<typeof useDashboardStats>
