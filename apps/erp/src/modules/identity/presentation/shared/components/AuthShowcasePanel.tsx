import { Check, MessageCircle } from 'lucide-react'
import { Logo } from '@mitay/ui/atoms/logo'
import { formatPEN } from '@mitay/utils'
import { cn } from '@mitay/ui/lib/utils'
import { brandPanelClassName } from '@/modules/identity/presentation/shared/brandPanel'

const HIGHLIGHTS = ['Sin comisiones', 'Pedidos por WhatsApp', 'Carta siempre al día']

const SAMPLE_ORDER = [
  { quantity: 2, dish: 'Cuy chactado', totalCents: 7000 },
  { quantity: 1, dish: 'Chicha morada 1 L', totalCents: 800 },
]

const SAMPLE_ORDER_TOTAL = SAMPLE_ORDER.reduce((sum, line) => sum + line.totalCents, 0)

function PanelShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="bg-(--panel-glow)/45 dark:bg-(--panel-glow)/80 absolute -top-32 -right-32 size-112 rounded-full blur-3xl" />
      <span className="bg-(--panel-ink)/8 dark:bg-(--panel-ink)/4 absolute -right-40 -bottom-40 size-128 rounded-full" />
      <span className="border-(--panel-ink)/20 absolute -right-16 -bottom-16 size-80 rounded-full border" />
    </div>
  )
}

function SampleOrderCard() {
  return (
    <figure
      aria-label="Ejemplo de un pedido que llega a tu WhatsApp"
      className="border-(--panel-ink)/20 bg-(--panel-deep)/35 w-full max-w-xs rounded-2xl border p-5 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <span className="bg-(--panel-ink) text-(--panel-deep) flex size-9 items-center justify-center rounded-full">
          <MessageCircle aria-hidden className="size-4.5" strokeWidth={2} />
        </span>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Nuevo pedido</span>
          <span className="text-xs opacity-80">por WhatsApp · ahora</span>
        </div>
      </div>
      <ul className="border-(--panel-ink)/15 mt-4 flex flex-col gap-2 border-t pt-4 text-sm">
        {SAMPLE_ORDER.map((line) => (
          <li key={line.dish} className="flex justify-between gap-4">
            <span>
              {line.quantity}× {line.dish}
            </span>
            <span className="tabular-nums">{formatPEN(line.totalCents)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-between text-sm font-bold">
        <span>Total</span>
        <span className="tabular-nums">{formatPEN(SAMPLE_ORDER_TOTAL)}</span>
      </div>
    </figure>
  )
}

export function AuthShowcasePanel() {
  return (
    <section
      aria-label="MITAY para restaurantes"
      className={cn(
        brandPanelClassName,
        'from-(--panel-deep) to-(--panel-base) text-(--panel-ink) relative hidden overflow-hidden bg-linear-to-br lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16',
      )}
    >
      <PanelShapes />
      <div className="relative flex items-center gap-3">
        <Logo variant="sm" className="size-10 rounded-xl shadow-lg" />
        <span className="font-heading text-lg font-bold tracking-wide">MITAY</span>
        <span aria-hidden className="bg-(--panel-ink)/40 h-4 w-px" />
        <span className="text-sm opacity-85">Restaurantes</span>
      </div>
      <div className="relative flex max-w-md flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="font-heading text-4xl leading-tight font-extrabold tracking-tight xl:text-5xl">
            Tu carta, a la mano de todo Abancay.
          </p>
          <p className="text-lg leading-relaxed opacity-90">
            El panel donde tu restaurante publica su carta y recibe pedidos por WhatsApp.
          </p>
        </div>
        <SampleOrderCard />
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          {HIGHLIGHTS.map((highlight) => (
            <li key={highlight} className="flex items-center gap-1.5">
              <Check aria-hidden className="size-4" strokeWidth={2.5} />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative flex items-center justify-between text-sm opacity-85">
        <span>Abancay, Apurímac</span>
        <span>Un producto de Sysari</span>
      </div>
    </section>
  )
}
