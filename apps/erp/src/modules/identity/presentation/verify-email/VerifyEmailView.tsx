import { AuthLayout } from '@/modules/identity/presentation/shared/components/AuthLayout'
import { VerifyEmailSection } from '@/modules/identity/presentation/verify-email/sections/VerifyEmailSection'

export function VerifyEmailView() {
  return (
    <AuthLayout>
      <VerifyEmailSection />
    </AuthLayout>
  )
}
