'use client'

import { useState } from 'react'
import { CircleAlert, CircleCheck, FolderPlus } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import type { SelectOption } from '@mitay/ui/atoms/select'
import { cn } from '@mitay/ui/lib/utils'
import { DraftCategoryCard } from '@/modules/catalog/presentation/catalog-import/components/DraftCategoryCard'
import { DraftDishDialog } from '@/modules/catalog/presentation/catalog-import/components/DraftDishDialog'
import type { MenuImportController } from '@/modules/catalog/presentation/catalog-import/hooks/useMenuImport'
import { ViewModeToggle } from '@/modules/catalog/presentation/shared/components/ViewModeToggle'
import type { ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

type MenuReviewSectionProps = {
  fileName: string
  menuImport: MenuImportController
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
}

function plural(count: number, singular: string, pluralForm: string) {
  return `${count} ${count === 1 ? singular : pluralForm}`
}

export function MenuReviewSection({ fileName, menuImport, viewMode, onViewModeChange }: MenuReviewSectionProps) {
  const { draft, validation, existingCategories } = menuImport
  const [pendingSnapshot, setPendingSnapshot] = useState<ReadonlySet<string> | null>(null)
  const [editingDishId, setEditingDishId] = useState<string | null>(null)
  const [dialogTrigger, setDialogTrigger] = useState<HTMLElement | null>(null)
  const editingDish = draft.dishes.find((dish) => dish.id === editingDishId) ?? null
  const showOnlyPending = pendingSnapshot !== null
  const pendingCount = Object.keys(validation.dishIssues).length
  const categoryOptions: SelectOption[] = draft.categories.map((category) => ({
    value: category.id,
    label:
      existingCategories.find((existing) => existing.id === category.targetCategoryId)?.name ??
      (category.name.trim() || 'Categoría sin nombre'),
  }))
  const visibleCategories = draft.categories
    .map((category) => ({
      category,
      dishes: draft.dishes.filter(
        (dish) => dish.categoryId === category.id && (pendingSnapshot === null || pendingSnapshot.has(dish.id)),
      ),
    }))
    .filter(({ category, dishes }) => !showOnlyPending || dishes.length > 0 || validation.categoryIssues[category.id])
  return (
    <section aria-labelledby="menu-review-title" className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 id="menu-review-title" className="text-lg font-semibold">
            Revisa lo que encontramos
          </h2>
          <p className="text-muted-foreground text-sm">
            {plural(draft.dishes.length, 'plato', 'platos')} en {plural(draft.categories.length, 'categoría', 'categorías')}{' '}
            de <span className="text-foreground font-medium break-all">{fileName}</span>. Corrige lo necesario antes de confirmar.
          </p>
        </div>
        <ViewModeToggle value={viewMode} onChange={onViewModeChange} className="self-start sm:self-auto" />
      </div>
      <div
        className={cn(
          'flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between',
          validation.errorCount > 0 ? 'border-destructive/40 bg-destructive/5' : 'border-success/40 bg-success/5',
        )}
      >
        <p className="flex items-start gap-2 text-sm">
          {validation.errorCount > 0 ? (
            <CircleAlert aria-hidden className="text-destructive mt-0.5 size-4 shrink-0" />
          ) : (
            <CircleCheck aria-hidden className="text-success mt-0.5 size-4 shrink-0" />
          )}
          <span>
            {validation.errorCount > 0
              ? `${plural(validation.errorCount, 'dato necesita', 'datos necesitan')} tu corrección antes de confirmar.`
              : 'Todo listo para confirmar.'}
            {validation.warningCount > 0 && (
              <span className="text-muted-foreground"> {plural(validation.warningCount, 'aviso', 'avisos')} para revisar.</span>
            )}
          </span>
        </p>
        {(pendingCount > 0 || showOnlyPending) && (
          <Button
            variant="outline"
            color="neutral"
            size="sm"
            aria-pressed={showOnlyPending}
            onClick={() => setPendingSnapshot(showOnlyPending ? null : new Set(Object.keys(validation.dishIssues)))}
            className="self-start sm:self-auto"
          >
            {showOnlyPending
              ? 'Ver todos los platos'
              : pendingCount === 1
                ? 'Ver solo el plato por revisar'
                : `Ver solo los ${pendingCount} por revisar`}
          </Button>
        )}
      </div>
      <div className="flex flex-col gap-4">
        {visibleCategories.map(({ category, dishes }) => (
          <DraftCategoryCard
            key={category.id}
            category={category}
            dishes={dishes}
            viewMode={viewMode}
            existingCategories={existingCategories}
            categoryOptions={categoryOptions}
            categoryIssue={validation.categoryIssues[category.id]}
            dishIssues={validation.dishIssues}
            onCategoryChange={menuImport.updateCategory}
            onCategoryRemove={menuImport.removeCategory}
            onDishChange={menuImport.updateDish}
            onDishRemove={menuImport.removeDish}
            onDishAdd={(categoryId) => {
              const dishId = menuImport.addDish(categoryId)
              if (viewMode !== 'grid') return
              setDialogTrigger(document.activeElement instanceof HTMLElement ? document.activeElement : null)
              setEditingDishId(dishId)
            }}
            onDishEdit={(dishId, trigger) => {
              setDialogTrigger(trigger)
              setEditingDishId(dishId)
            }}
          />
        ))}
      </div>
      <DraftDishDialog
        dish={editingDish}
        issues={editingDish ? (validation.dishIssues[editingDish.id] ?? []) : []}
        categoryOptions={categoryOptions}
        onChange={menuImport.updateDish}
        onRemove={menuImport.removeDish}
        onClose={() => setEditingDishId(null)}
        returnFocusTo={dialogTrigger}
      />
      {!showOnlyPending && (
        <Button variant="outline" color="neutral" onClick={menuImport.addCategory} className="self-start">
          <FolderPlus aria-hidden />
          Agregar categoría
        </Button>
      )}
    </section>
  )
}
