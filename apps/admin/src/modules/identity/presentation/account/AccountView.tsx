import { AccountDetailsSection } from '@/modules/identity/presentation/account/sections/AccountDetailsSection'
import { PasswordSection } from '@/modules/identity/presentation/account/sections/PasswordSection'
import { adminAccountFixture } from '@/modules/identity/presentation/shared/fixtures/adminAccountFixture'

export function AccountView() {
  const account = adminAccountFixture
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Mi cuenta</h1>
      <AccountDetailsSection fullName={account.fullName} email={account.email} roleLabel={account.roleLabel} />
      <PasswordSection email={account.email} />
    </div>
  )
}
