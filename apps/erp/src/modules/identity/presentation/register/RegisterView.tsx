import { RegisterFormSection } from '@/modules/identity/presentation/register/sections/RegisterFormSection'
import { AuthLayout } from '@/modules/identity/presentation/shared/components/AuthLayout'

export function RegisterView() {
  return (
    <AuthLayout>
      <RegisterFormSection />
    </AuthLayout>
  )
}
