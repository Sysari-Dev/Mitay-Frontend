import { Suspense } from 'react'
import { CatalogBody } from '@/modules/catalog/presentation/catalog/CatalogBody'
import { CatalogContent } from '@/modules/catalog/presentation/catalog/CatalogContent'
import { readViewModeCookie } from '@/modules/catalog/presentation/shared/readViewModeCookie'
import { CATALOG_VIEW_MODE_COOKIE } from '@/modules/catalog/presentation/shared/viewMode'

async function CatalogContentWithViewMode() {
  const initialViewMode = await readViewModeCookie(CATALOG_VIEW_MODE_COOKIE)
  return <CatalogContent initialViewMode={initialViewMode} />
}

export function CatalogView() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<CatalogBody />}>
        <CatalogContentWithViewMode />
      </Suspense>
    </div>
  )
}
