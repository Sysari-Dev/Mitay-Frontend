import Link from 'next/link'
import { Printer } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { restaurantProfileFixture } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'
import { getRestaurantPublicUrl } from '@/modules/restaurant/presentation/shared/restaurantPublicUrl'
import { MitayQrCode, QR_PAPER_COLOR } from '@/shared/components/MitayQrCode'

export function TableQrSection() {
  const profile = restaurantProfileFixture

  return (
    <section
      aria-labelledby="table-qr-title"
      className="bg-card border-border flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
    >
      <div className="flex items-center gap-4 sm:flex-1">
        <div className="border-border shrink-0 rounded-lg border p-1.5" style={{ backgroundColor: QR_PAPER_COLOR }}>
          <MitayQrCode
            value={getRestaurantPublicUrl(profile)}
            title={`Código QR de la carta de ${profile.tradeName}`}
            className="block size-16"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <h2 id="table-qr-title" className="font-semibold">
            Tu QR para las mesas
          </h2>
          <p className="text-muted-foreground text-sm">
            Tus clientes lo escanean y llegan directo a tu carta en MITAY. Ponlo en tus mesas, la caja o la puerta.
          </p>
        </div>
      </div>
      <Button asChild className="w-full sm:w-auto">
        <Link href="/table-qr">
          <Printer aria-hidden />
          Imprimir cartel
        </Link>
      </Button>
    </section>
  )
}
