import { Skeleton } from '@mitay/ui/atoms/skeleton'
import type { CustomerListController } from '@/modules/administration/presentation/customers/hooks/useCustomerList'
import { CustomerFiltersSection } from '@/modules/administration/presentation/customers/sections/CustomerFiltersSection'
import { CustomerListSection } from '@/modules/administration/presentation/customers/sections/CustomerListSection'

function formatSummary(list: CustomerListController) {
  const { all, suspended } = list.counts
  if (all === 0) return 'Ningún cliente registrado todavía'
  const total = all === 1 ? '1 cliente registrado en la app' : `${all} clientes registrados en la app`
  if (suspended === 0) return total
  return `${total} · ${suspended === 1 ? '1 suspendido' : `${suspended} suspendidos`}`
}

export function CustomersBody({ list }: { list?: CustomerListController }) {
  return (
    <div aria-busy={!list} className="flex flex-col gap-6">
      {!list && (
        <span role="status" className="sr-only">
          Cargando clientes
        </span>
      )}
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Clientes</h1>
        {list ? <p className="text-muted-foreground">{formatSummary(list)}</p> : <Skeleton className="h-5 w-64 max-w-full" />}
      </header>
      {(!list || list.totalCount > 0) && <CustomerFiltersSection list={list} />}
      <CustomerListSection list={list} />
    </div>
  )
}
