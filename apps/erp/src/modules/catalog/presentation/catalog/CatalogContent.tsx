'use client'

import { useState } from 'react'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { CatalogBody } from '@/modules/catalog/presentation/catalog/CatalogBody'
import { CategoryManagerDialog } from '@/modules/catalog/presentation/catalog/components/CategoryManagerDialog'
import { useCatalog } from '@/modules/catalog/presentation/catalog/hooks/useCatalog'
import { useViewMode } from '@/modules/catalog/presentation/shared/hooks/useViewMode'
import { CATALOG_VIEW_MODE_COOKIE, type ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

export function CatalogContent({ initialViewMode }: { initialViewMode: ViewMode }) {
  const status = usePreviewState()
  const catalog = useCatalog()
  const [isCategoryManagerOpen, setIsCategoryManagerOpen] = useState(false)
  const [viewMode, setViewMode] = useViewMode(CATALOG_VIEW_MODE_COOKIE, initialViewMode)
  if (status === 'loading') return <CatalogBody viewMode={viewMode} />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar tu carta" />
  }
  return (
    <>
      <CatalogBody
        catalog={catalog}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onManageCategories={() => setIsCategoryManagerOpen(true)}
      />
      <CategoryManagerDialog open={isCategoryManagerOpen} onOpenChange={setIsCategoryManagerOpen} catalog={catalog} />
    </>
  )
}
