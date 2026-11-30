'use client'

import { useId, useState } from 'react'
import { CircleAlert, Plus, Trash2 } from 'lucide-react'
import type { MenuCategory, MenuDraftCategory, MenuDraftCategoryIssue, MenuDraftDish, MenuDraftDishIssue } from '@mitay/core/catalog'
import { Badge } from '@mitay/ui/atoms/badge'
import { Button } from '@mitay/ui/atoms/button'
import { Card } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { Select, type SelectOption } from '@mitay/ui/atoms/select'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { DraftDishRow } from '@/modules/catalog/presentation/catalog-import/components/DraftDishRow'
import { DraftDishTile } from '@/modules/catalog/presentation/catalog-import/components/DraftDishTile'
import { categoryIssueMessages } from '@/modules/catalog/presentation/catalog-import/menuImportMessages'
import type { ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

const NEW_CATEGORY_VALUE = 'new'

type DraftCategoryCardProps = {
  category: MenuDraftCategory
  dishes: readonly MenuDraftDish[]
  viewMode: ViewMode
  existingCategories: readonly MenuCategory[]
  categoryOptions: SelectOption[]
  categoryIssue: MenuDraftCategoryIssue | undefined
  dishIssues: Record<string, MenuDraftDishIssue[]>
  onCategoryChange: (categoryId: string, changes: Partial<Omit<MenuDraftCategory, 'id'>>) => void
  onCategoryRemove: (categoryId: string) => void
  onDishChange: (dishId: string, changes: Partial<Omit<MenuDraftDish, 'id'>>) => void
  onDishRemove: (dishId: string) => void
  onDishAdd: (categoryId: string) => void
  onDishEdit: (dishId: string, trigger: HTMLElement) => void
}

function formatDishCount(count: number) {
  return count === 1 ? '1 plato' : `${count} platos`
}

export function DraftCategoryCard({
  category,
  dishes,
  viewMode,
  existingCategories,
  categoryOptions,
  categoryIssue,
  dishIssues,
  onCategoryChange,
  onCategoryRemove,
  onDishChange,
  onDishRemove,
  onDishAdd,
  onDishEdit,
}: DraftCategoryCardProps) {
  const headingId = useId()
  const issueId = useId()
  const [isConfirmingRemove, setIsConfirmingRemove] = useState(false)
  const target = existingCategories.find((existing) => existing.id === category.targetCategoryId)
  const displayName = target?.name ?? (category.name.trim() || 'Categoría sin nombre')
  const destinationOptions: SelectOption[] = [
    { value: NEW_CATEGORY_VALUE, label: 'Crear como categoría nueva' },
    ...existingCategories.map((existing) => ({ value: existing.id, label: `Agregar a «${existing.name}»` })),
  ]
  return (
    <section aria-labelledby={headingId}>
      <Card className="flex flex-col gap-4 p-4 sm:p-5">
        <header className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 id={headingId} className="truncate text-base font-semibold">
                  {displayName}
                </h3>
                {target ? <Badge variant="outline">Ya existe</Badge> : <Badge variant="secondary">Nueva</Badge>}
              </div>
              <p className="text-muted-foreground text-sm">{formatDishCount(dishes.length)}</p>
            </div>
            <Button
              variant="ghost"
              color="neutral"
              size="icon-lg"
              aria-label={`Quitar la categoría ${displayName}`}
              onClick={() => (dishes.length > 0 ? setIsConfirmingRemove(true) : onCategoryRemove(category.id))}
              className="text-muted-foreground hover:text-destructive shrink-0"
            >
              <Trash2 />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Select
              aria-label={`Dónde guardar ${displayName}`}
              options={destinationOptions}
              value={category.targetCategoryId ?? NEW_CATEGORY_VALUE}
              onValueChange={(value) =>
                onCategoryChange(category.id, { targetCategoryId: value === NEW_CATEGORY_VALUE ? null : value })
              }
            />
            {!target && (
              <div className="flex flex-col gap-1.5">
                <Input
                  aria-label="Nombre de la categoría nueva"
                  placeholder="Nombre de la categoría"
                  value={category.name}
                  onChange={(event) => onCategoryChange(category.id, { name: event.target.value })}
                  aria-invalid={categoryIssue ? true : undefined}
                  aria-describedby={categoryIssue ? issueId : undefined}
                />
                {categoryIssue && (
                  <p id={issueId} className="text-destructive flex items-start gap-1.5 text-xs">
                    <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
                    {categoryIssueMessages[categoryIssue]}
                  </p>
                )}
              </div>
            )}
          </div>
        </header>
        {dishes.length > 0 && viewMode === 'grid' && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {dishes.map((dish) => (
              <DraftDishTile key={dish.id} dish={dish} issues={dishIssues[dish.id] ?? []} onEdit={onDishEdit} />
            ))}
          </ul>
        )}
        {dishes.length > 0 && viewMode === 'list' && (
          <ul className="flex flex-col gap-3">
            {dishes.map((dish) => (
              <DraftDishRow
                key={dish.id}
                dish={dish}
                issues={dishIssues[dish.id] ?? []}
                categoryOptions={categoryOptions}
                onChange={onDishChange}
                onRemove={onDishRemove}
              />
            ))}
          </ul>
        )}
        <Button variant="outline" color="neutral" onClick={() => onDishAdd(category.id)} className="self-start">
          <Plus aria-hidden />
          Agregar plato
        </Button>
      </Card>
      <ConfirmDialog
        open={isConfirmingRemove}
        onOpenChange={setIsConfirmingRemove}
        title={`¿Quitar «${displayName}»?`}
        description={`Se quitará de la revisión junto con ${formatDishCount(dishes.length)}. No se agregarán a tu carta.`}
        confirmLabel="Quitar categoría"
        onConfirm={() => onCategoryRemove(category.id)}
      />
    </section>
  )
}
