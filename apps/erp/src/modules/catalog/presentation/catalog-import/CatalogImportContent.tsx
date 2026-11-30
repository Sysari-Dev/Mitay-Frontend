'use client'

import { RotateCw, TriangleAlert } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { usePreviewState } from '@/shared/hooks/usePreviewState'
import { useMenuImport } from '@/modules/catalog/presentation/catalog-import/hooks/useMenuImport'
import { MenuAnalyzingSection } from '@/modules/catalog/presentation/catalog-import/sections/MenuAnalyzingSection'
import { MenuImportDoneSection } from '@/modules/catalog/presentation/catalog-import/sections/MenuImportDoneSection'
import { MenuReviewActionsSection } from '@/modules/catalog/presentation/catalog-import/sections/MenuReviewActionsSection'
import { MenuReviewSection } from '@/modules/catalog/presentation/catalog-import/sections/MenuReviewSection'
import { MenuUploadSection } from '@/modules/catalog/presentation/catalog-import/sections/MenuUploadSection'
import { useViewMode } from '@/modules/catalog/presentation/shared/hooks/useViewMode'
import { MENU_IMPORT_VIEW_MODE_COOKIE, type ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

export function CatalogImportSkeleton() {
  return (
    <div aria-busy className="grid gap-6 lg:grid-cols-3">
      <span role="status" className="sr-only">
        Cargando
      </span>
      <Skeleton className="h-64 rounded-2xl lg:col-span-2" />
      <Skeleton className="h-64 rounded-xl" />
    </div>
  )
}

export function CatalogImportContent({ initialViewMode }: { initialViewMode: ViewMode }) {
  const status = usePreviewState()
  const menuImport = useMenuImport()
  const [viewMode, setViewMode] = useViewMode(MENU_IMPORT_VIEW_MODE_COOKIE, initialViewMode)
  const { step } = menuImport
  if (status === 'loading') return <CatalogImportSkeleton />
  if (status === 'error') {
    return (
      <EmptyState
        tone="destructive"
        icon={<TriangleAlert />}
        title="No pudimos preparar la carga de tu carta"
        description="Revisa tu conexión a internet e inténtalo de nuevo."
        action={
          <Button variant="outline" color="neutral" onClick={() => window.location.reload()}>
            <RotateCw aria-hidden />
            Reintentar
          </Button>
        }
      />
    )
  }
  if (step.name === 'analyzing') {
    return <MenuAnalyzingSection fileName={step.fileName} progress={step.progress} onCancel={menuImport.cancelAnalysis} />
  }
  if (step.name === 'done') return <MenuImportDoneSection summary={step.summary} onRestart={menuImport.restart} />
  if (step.name === 'review') {
    return (
      <div className="flex flex-col gap-6">
        <MenuReviewSection
          fileName={step.fileName}
          menuImport={menuImport}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
        <MenuReviewActionsSection
          dishCount={menuImport.draft.dishes.length}
          errorCount={menuImport.validation.errorCount}
          canConfirm={menuImport.validation.canConfirm}
          isSaving={menuImport.isSaving}
          onConfirm={menuImport.confirm}
          onRestart={menuImport.restart}
        />
      </div>
    )
  }
  return <MenuUploadSection failure={step.failure} onFileAccepted={menuImport.analyzeFile} />
}
