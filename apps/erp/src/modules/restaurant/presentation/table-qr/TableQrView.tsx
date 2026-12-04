import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { PrintPosterButton } from '@/modules/restaurant/presentation/table-qr/components/PrintPosterButton'
import { TableQrPoster } from '@/modules/restaurant/presentation/table-qr/components/TableQrPoster'
import { restaurantProfileFixture } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'

const PRINT_PAGE_STYLE = '@page { size: A4 portrait; margin: 0; }'

export function TableQrView() {
  return (
    <div className="bg-muted flex min-h-full flex-1 flex-col print:bg-transparent">
      <style>{PRINT_PAGE_STYLE}</style>
      <header className="bg-background/95 border-border sticky top-0 z-10 border-b backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Button asChild variant="ghost" color="neutral">
            <Link href="/">
              <ArrowLeft aria-hidden />
              Volver
            </Link>
          </Button>
          <PrintPosterButton />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 print:max-w-none print:p-0">
        <div className="flex flex-col gap-1 print:hidden">
          <h1 className="text-2xl font-bold tracking-tight">Cartel para tus mesas</h1>
          <p className="text-muted-foreground">
            Imprímelo en A4 y ponlo en tus mesas, la caja o la puerta. Tus clientes lo escanean y llegan directo a tu carta en
            MITAY.
          </p>
        </div>
        <TableQrPoster profile={restaurantProfileFixture} />
      </main>
    </div>
  )
}
