'use client'

import { CircleCheck } from 'lucide-react'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { useAccount } from '@/modules/identity/presentation/account/hooks/useAccount'
import { AccountDetailsSection } from '@/modules/identity/presentation/account/sections/AccountDetailsSection'
import { DeleteAccountSection } from '@/modules/identity/presentation/account/sections/DeleteAccountSection'
import { PasswordSection } from '@/modules/identity/presentation/account/sections/PasswordSection'
import { PlanSection } from '@/modules/identity/presentation/account/sections/PlanSection'
import { SessionsSection } from '@/modules/identity/presentation/account/sections/SessionsSection'

export function AccountSkeleton() {
  return (
    <div aria-busy className="flex flex-col gap-6">
      <span role="status" className="sr-only">
        Cargando tu cuenta
      </span>
      <AccountDetailsSection />
      <PasswordSection />
      <PlanSection />
    </div>
  )
}

export function AccountContent() {
  const status = usePreviewState()
  const { account, pendingAction, isDeleted, signOut, signOutEverywhere, deleteAccount } = useAccount()
  if (status === 'loading') return <AccountSkeleton />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar tu cuenta" />
  }
  if (isDeleted) {
    return (
      <EmptyState
        icon={<CircleCheck />}
        title="Tu cuenta fue eliminada"
        description="Borramos tu restaurante y todos tus datos de MITAY. Gracias por haber sido parte."
      />
    )
  }
  return (
    <div className="flex flex-col gap-6">
      <AccountDetailsSection account={account} />
      <PasswordSection account={account} />
      <PlanSection plan={account.plan} />
      <SessionsSection pendingAction={pendingAction} onSignOut={signOut} onSignOutEverywhere={signOutEverywhere} />
      <DeleteAccountSection
        isDeleting={pendingAction === 'delete'}
        isDisabled={pendingAction !== null && pendingAction !== 'delete'}
        onDelete={deleteAccount}
      />
    </div>
  )
}
