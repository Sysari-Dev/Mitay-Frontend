import { Suspense } from 'react'
import { AccountContent, AccountSkeleton } from '@/modules/identity/presentation/account/AccountContent'

export function AccountView() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Mi cuenta</h1>
      <Suspense fallback={<AccountSkeleton />}>
        <AccountContent />
      </Suspense>
    </div>
  )
}
