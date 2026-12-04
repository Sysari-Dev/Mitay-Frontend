import type { CSSProperties } from 'react'
import Image from 'next/image'
import { Logo } from '@mitay/ui/atoms/logo'
import { getRestaurantInitials } from '@/modules/restaurant/presentation/shared/brandStyle'
import type { RestaurantProfile } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'
import { getRestaurantPublicUrl } from '@/modules/restaurant/presentation/shared/restaurantPublicUrl'
import { MitayQrCode } from '@/shared/components/MitayQrCode'

const POSTER_INK = '#1c1917'
const POSTER_MUTED_INK = '#57534e'
const POSTER_PAPER = '#ffffff'
const POSTER_SOFT_PAPER = '#faf7f5'
const MITAY_CORAL = '#e84e34'
const MITAY_DOMAIN = 'mitay.sysari.net'

const ORDER_STEPS = ['Escanea el código', 'Elige tus platos', 'Envía tu pedido por WhatsApp']

function getPosterStyle(brandColor: string) {
  const posterVariables = {
    '--poster-ink': POSTER_INK,
    '--poster-muted-ink': POSTER_MUTED_INK,
    '--poster-paper': POSTER_PAPER,
    '--poster-soft-paper': POSTER_SOFT_PAPER,
    '--poster-brand': brandColor,
    '--poster-coral': MITAY_CORAL,
    printColorAdjust: 'exact',
    WebkitPrintColorAdjust: 'exact',
  }
  return posterVariables as CSSProperties
}

export function TableQrPoster({ profile }: { profile: RestaurantProfile }) {
  return (
    <article
      aria-label={`Cartel con el código QR de ${profile.tradeName}`}
      style={getPosterStyle(profile.brandColor)}
      className="@container mx-auto flex aspect-[210/297] w-full max-w-[210mm] flex-col overflow-hidden rounded-2xl bg-(--poster-paper) text-(--poster-ink) shadow-xl print:aspect-auto print:h-[297mm] print:w-[210mm] print:max-w-none print:rounded-none print:shadow-none"
    >
      <div className="h-[2.5cqw] shrink-0 bg-(--poster-brand)" />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-evenly px-[8cqw] py-[4cqw] text-center">
        <div className="flex flex-col items-center gap-[2cqw]">
          <div className="relative flex size-[13cqw] items-center justify-center overflow-hidden rounded-[3.5cqw] bg-(--poster-brand) font-heading text-[5cqw] font-extrabold text-(--poster-paper)">
            {profile.logoUrl ? (
              <Image src={profile.logoUrl} alt="" fill unoptimized sizes="160px" className="object-cover" />
            ) : (
              getRestaurantInitials(profile.tradeName)
            )}
          </div>
          <div className="flex flex-col gap-[0.5cqw]">
            <h2 className="font-heading text-[7cqw] leading-tight font-extrabold">{profile.tradeName}</h2>
            {profile.slogan && <p className="text-[3cqw] text-(--poster-muted-ink)">{profile.slogan}</p>}
          </div>
        </div>
        <p className="font-heading text-[5.5cqw] leading-tight font-bold">
          Escanea y pide <span className="text-(--poster-brand)">desde tu celular</span>
        </p>
        <div className="rounded-[4cqw] border-[0.5cqw] border-(--poster-brand) bg-(--poster-paper) p-[3cqw]">
          <MitayQrCode
            value={getRestaurantPublicUrl(profile)}
            title={`Código QR de la carta de ${profile.tradeName} en MITAY`}
            className="block size-[46cqw]"
          />
        </div>
        <ol className="grid w-full grid-cols-3 gap-[3cqw]">
          {ORDER_STEPS.map((step, index) => (
            <li key={step} className="flex flex-col items-center gap-[1.5cqw]">
              <span className="flex size-[7cqw] items-center justify-center rounded-full bg-(--poster-brand) font-heading text-[3.5cqw] font-extrabold text-(--poster-paper)">
                {index + 1}
              </span>
              <span className="text-[2.8cqw] leading-snug font-semibold">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <footer className="flex shrink-0 items-center justify-center gap-[2.5cqw] bg-(--poster-soft-paper) px-[8cqw] py-[3.5cqw]">
        <Logo variant="sm" className="size-[7cqw] rounded-[1.8cqw]" />
        <p className="text-left text-[2.6cqw] leading-snug">
          <span className="font-bold">Encuéntranos en la app MITAY</span>
          <br />
          <span className="text-(--poster-muted-ink)">Sin comisiones · {MITAY_DOMAIN}</span>
        </p>
      </footer>
    </article>
  )
}
