import { Logo } from '@mitay/ui/atoms/logo'
import { ThemeToggle } from '@mitay/ui/molecules/theme-toggle'
import { AdminLoginFormSection } from '@/modules/identity/presentation/login/sections/AdminLoginFormSection'

export function LoginView() {
  return (
    <div className="bg-background relative flex min-h-dvh flex-1 flex-col">
      <div className="flex justify-end p-4 sm:p-6">
        <ThemeToggle />
      </div>
      <main className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Logo variant="sm" className="size-12 rounded-xl" />
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-extrabold tracking-tight">MITAY Admin</h1>
              <p className="text-muted-foreground text-sm">Ingresa con tu cuenta del equipo Sysari.</p>
            </div>
          </div>
          <div className="bg-card border-border rounded-2xl border p-6 shadow-sm sm:p-8">
            <AdminLoginFormSection />
          </div>
          <p className="text-muted-foreground text-center text-xs">Acceso restringido. La actividad queda registrada.</p>
        </div>
      </main>
    </div>
  )
}
