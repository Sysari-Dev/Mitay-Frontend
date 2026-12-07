import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getAccountStatus, type ManagedCustomer } from '@mitay/core/administration'
import { DataListRow } from '@mitay/ui/organisms/data-list'
import { formatAdminDate } from '@/modules/administration/presentation/shared/adminCopy'
import { AccountStatusBadge } from '@/modules/administration/presentation/shared/components/AccountStatusBadge'
import { formatDistrictName, signInMethodLabels } from '@/modules/administration/presentation/shared/customerCopy'

export const customerListColumns = ['Cliente', 'Ingresa con', 'Distrito', 'Estado', 'Registro', '']

export const customerListGridClassName =
  'md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_8rem_8rem_1.25rem]'

export function CustomerListItem({ customer }: { customer: ManagedCustomer }) {
  return (
    <DataListRow asChild gridClassName={customerListGridClassName}>
      <Link href={`/customers/${customer.id}`}>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:contents">
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-semibold">{customer.fullName}</span>
            <span className="text-muted-foreground truncate text-sm">{customer.email}</span>
          </div>
          <div className="text-muted-foreground flex min-w-0 flex-wrap gap-x-1 text-sm md:contents">
            <span className="truncate md:text-foreground">{signInMethodLabels[customer.signInMethod]}</span>
            <span aria-hidden className="md:hidden">·</span>
            <span className="truncate md:text-foreground">{formatDistrictName(customer.districtName)}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:contents">
            <AccountStatusBadge status={getAccountStatus(customer)} />
            <span className="text-muted-foreground text-sm tabular-nums">
              <span className="md:sr-only">Registrado el </span>
              {formatAdminDate(customer.registeredOn)}
            </span>
          </div>
        </div>
        <ChevronRight aria-hidden className="text-muted-foreground mt-0.5 size-5 shrink-0 md:mt-0" />
      </Link>
    </DataListRow>
  )
}
