import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import {
  CatalogImportContent,
  CatalogImportSkeleton,
} from '@/modules/catalog/presentation/catalog-import/CatalogImportContent'
import { readViewModeCookie } from '@/modules/catalog/presentation/shared/readViewModeCookie'
import { MENU_IMPORT_VIEW_MODE_COOKIE } from '@/modules/catalog/presentation/shared/viewMode'

async function CatalogImportContentWithViewMode() {
  const initialViewMode = await readViewModeCookie(MENU_IMPORT_VIEW_MODE_COOKIE)
  return <CatalogImportContent initialViewMode={initialViewMode} />
}

export function CatalogImportView() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 pt-6 pb-6 sm:px-6 lg:px-8 lg:pt-8">
      <header className="flex flex-col gap-3">
        <Button asChild variant="link" color="neutral" size="sm" className="self-start">
          <Link href="/catalog">
            <ArrowLeft aria-hidden />
            Mi carta
          </Link>
        </Button>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Subir carta</h1>
          <p className="text-muted-foreground max-w-2xl">
            Convierte tu carta en PDF en platos listos para vender, sin tipearlos uno por uno.
          </p>
        </div>
      </header>
      <Suspense fallback={<CatalogImportSkeleton />}>
        <CatalogImportContentWithViewMode />
      </Suspense>
    </div>
  )
}
