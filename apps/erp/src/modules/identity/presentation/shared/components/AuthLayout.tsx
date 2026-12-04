import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@mitay/ui/atoms/logo'
import { ThemeToggle } from '@mitay/ui/molecules/theme-toggle'
import { cn } from '@mitay/ui/lib/utils'
import { brandPanelClassName } from '@/modules/identity/presentation/shared/brandPanel'
import { AuthShowcasePanel } from '@/modules/identity/presentation/shared/components/AuthShowcasePanel'
import { WEB_URL } from '@/shared/config/webUrl'

function MobileBrandBand() {
  return (
    <div
      className={cn(
        brandPanelClassName,
        'from-(--panel-deep) to-(--panel-base) text-(--panel-ink) relative overflow-hidden bg-linear-to-br px-6 py-6 lg:hidden',
      )}
    >
      <span aria-hidden className="bg-(--panel-glow)/45 dark:bg-(--panel-glow)/80 absolute -top-20 -right-16 size-56 rounded-full blur-2xl" />
      <span aria-hidden className="bg-(--panel-ink)/8 absolute -top-16 -right-20 size-40 rounded-full" />
      <div className="relative flex items-center gap-3">
        <Logo variant="sm" className="size-9 rounded-lg" />
        <span className="font-heading font-bold tracking-wide">MITAY</span>
        <span aria-hidden className="bg-(--panel-ink)/30 h-4 w-px" />
        <span className="text-sm opacity-75">Restaurantes</span>
      </div>
    </div>
  )
}

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background grid min-h-dvh flex-1 lg:grid-cols-[1fr_1fr]">
      <AuthShowcasePanel />
      <div className="flex flex-col">
        <MobileBrandBand />
        <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-8 lg:pt-6">
          <a
            href={WEB_URL}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Volver a MITAY
          </a>
          <ThemeToggle />
        </div>
        <main className="flex flex-1 items-center justify-center px-4 pt-6 pb-12 sm:px-8">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  )
}
