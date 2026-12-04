import { BookOpen, HandCoins, MessageCircle } from 'lucide-react'
import { Logo } from '@mitay/ui/atoms/logo'
import { brandPanelStyle } from '@/modules/identity/presentation/shared/brandPanel'

const BENEFITS = [
  { icon: HandCoins, title: 'Sin comisiones', description: 'Lo que vendes es tuyo, completo.' },
  { icon: MessageCircle, title: 'Pedidos directo a tu WhatsApp', description: 'Sin intermediarios ni apps adicionales.' },
  { icon: BookOpen, title: 'Tu carta siempre al día', description: 'Cambia platos y precios en segundos.' },
]

const CONTOUR_SIZES = ['size-64', 'size-96', 'size-128', 'size-160', 'size-192']

function ContourLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute -right-48 -bottom-48">
      {CONTOUR_SIZES.map((size) => (
        <span
          key={size}
          className={`${size} border-(--panel-ink)/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border`}
        />
      ))}
    </div>
  )
}

export function AuthShowcasePanel() {
  return (
    <section
      aria-label="MITAY para restaurantes"
      style={brandPanelStyle}
      className="from-(--panel-deep) to-(--panel-base) text-(--panel-ink) relative hidden overflow-hidden bg-linear-to-br lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16"
    >
      <ContourLines />
      <div className="relative flex items-center gap-3">
        <Logo variant="sm" className="size-10 rounded-xl" />
        <span className="font-heading text-lg font-bold tracking-wide">MITAY</span>
        <span aria-hidden className="bg-(--panel-ink)/30 h-4 w-px" />
        <span className="text-sm opacity-75">Restaurantes</span>
      </div>
      <div className="relative flex max-w-md flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="font-heading text-4xl leading-tight font-bold tracking-tight xl:text-5xl">
            Tu carta, a la mano de todo Abancay.
          </p>
          <p className="text-lg leading-relaxed opacity-80">
            El panel donde tu restaurante publica su carta y recibe pedidos por WhatsApp.
          </p>
        </div>
        <ul className="flex flex-col gap-5">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-4">
              <span
                aria-hidden
                className="border-(--panel-ink)/25 flex size-10 shrink-0 items-center justify-center rounded-full border"
              >
                <Icon className="size-4.5" strokeWidth={1.75} />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">{title}</span>
                <span className="text-sm opacity-70">{description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-(--panel-ink)/15 relative flex items-center justify-between border-t pt-6 text-sm opacity-70">
        <span>Abancay, Apurímac</span>
        <span>Un producto de Sysari</span>
      </div>
    </section>
  )
}
