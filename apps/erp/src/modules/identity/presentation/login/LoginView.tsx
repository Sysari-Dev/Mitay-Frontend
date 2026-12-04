import { LoginFormSection } from '@/modules/identity/presentation/login/sections/LoginFormSection'
import { AuthLayout } from '@/modules/identity/presentation/shared/components/AuthLayout'

export function LoginView() {
  return (
    <AuthLayout>
      <LoginFormSection />
    </AuthLayout>
  )
}
