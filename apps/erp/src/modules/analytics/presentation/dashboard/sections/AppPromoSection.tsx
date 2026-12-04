import { Smartphone, X } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { AppDownloadQr } from '@/shared/components/AppDownloadQr'
import { AppStoreButtons } from '@/shared/components/AppStoreButtons'

export function AppPromoSection({ onDismiss }: { onDismiss: () => void }) {
  return (
    <section
      aria-labelledby="app-promo-title"
      className="border-border from-primary/10 via-card to-card relative flex items-center gap-6 rounded-xl border bg-linear-to-br p-5 sm:p-6 sm:pr-14"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex items-start gap-3 pr-8">
          <span aria-hidden className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full">
            <Smartphone className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <h2 id="app-promo-title" className="text-base font-semibold sm:text-lg">
              Tus clientes te encuentran en la app MITAY
            </h2>
            <p className="text-muted-foreground text-sm">
              Descárgala y mira tu local como lo ven ellos.
              <span className="hidden sm:inline"> Escanea el código con la cámara de tu celular.</span>
            </p>
          </div>
        </div>
        <AppStoreButtons />
      </div>
      <AppDownloadQr className="hidden sm:block" />
      <Button
        variant="ghost"
        color="neutral"
        size="icon-sm"
        aria-label="Ocultar aviso de la app"
        className="absolute top-3 right-3"
        onClick={onDismiss}
      >
        <X />
      </Button>
    </section>
  )
}
