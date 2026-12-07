'use client'

import { getAccountStatus, type ManagedCustomer } from '@mitay/core/administration'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { CustomerInfoSection } from '@/modules/administration/presentation/customer-detail/sections/CustomerInfoSection'
import { CustomerStatusSection } from '@/modules/administration/presentation/customer-detail/sections/CustomerStatusSection'
import { AccountStatusBadge } from '@/modules/administration/presentation/shared/components/AccountStatusBadge'
import { formatDistrictName } from '@/modules/administration/presentation/shared/customerCopy'
import { useAccountModeration } from '@/modules/administration/presentation/shared/hooks/useAccountModeration'

const SKELETON_CARD_HEIGHTS = ['h-72', 'h-36']

export function CustomerDetailSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-6">
      <span role="status" className="sr-only">
        Cargando cliente
      </span>
      <div aria-hidden className="flex flex-col gap-2">
        <Skeleton className="h-9 w-72 max-w-full" />
        <Skeleton className="h-5 w-40" />
      </div>
      {SKELETON_CARD_HEIGHTS.map((height) => (
        <Skeleton key={height} aria-hidden className={`${height} w-full rounded-xl`} />
      ))}
    </div>
  )
}

export function CustomerDetailBody({ initialCustomer }: { initialCustomer: ManagedCustomer }) {
  const moderation = useAccountModeration(initialCustomer)
  const customer = moderation.account
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{customer.fullName}</h1>
          <AccountStatusBadge status={getAccountStatus(customer)} />
        </div>
        <p className="text-muted-foreground">Cliente de la app · {formatDistrictName(customer.districtName)}</p>
      </header>
      <CustomerInfoSection customer={customer} />
      <CustomerStatusSection moderation={moderation} />
    </div>
  )
}
