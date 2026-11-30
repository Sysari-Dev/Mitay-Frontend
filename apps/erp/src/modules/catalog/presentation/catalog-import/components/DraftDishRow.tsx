'use client'

import { useId, useState } from 'react'
import { CircleAlert, TriangleAlert, Trash2 } from 'lucide-react'
import {
  centsToPriceInput,
  dishPriceSchema,
  isDishIssueBlocking,
  type MenuDraftDish,
  type MenuDraftDishIssue,
} from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import { Input } from '@mitay/ui/atoms/input'
import { Select, type SelectOption } from '@mitay/ui/atoms/select'
import { Textarea } from '@mitay/ui/atoms/textarea'
import { cn } from '@mitay/ui/lib/utils'
import { dishIssueMessages } from '@/modules/catalog/presentation/catalog-import/menuImportMessages'

type DraftDishRowProps = {
  dish: MenuDraftDish
  issues: readonly MenuDraftDishIssue[]
  categoryOptions: SelectOption[]
  onChange: (dishId: string, changes: Partial<Omit<MenuDraftDish, 'id'>>) => void
  onRemove: (dishId: string) => void
}

export function DraftDishRow({ dish, issues, categoryOptions, onChange, onRemove }: DraftDishRowProps) {
  const messageId = useId()
  const [priceText, setPriceText] = useState(dish.priceCents === null ? '' : centsToPriceInput(dish.priceCents))
  const [priceError, setPriceError] = useState<string | null>(null)
  const visibleIssues = priceError ? issues.filter((issue) => issue !== 'missing-price') : issues
  const hasError = priceError !== null || issues.some(isDishIssueBlocking)
  const dishLabel = dish.name.trim() || 'plato sin nombre'

  function commitPrice() {
    if (priceText.trim() === '') {
      setPriceError(null)
      onChange(dish.id, { priceCents: null })
      return
    }
    const parsed = dishPriceSchema.safeParse(priceText)
    setPriceError(parsed.success ? null : (parsed.error.issues[0]?.message ?? 'Precio no válido'))
    onChange(dish.id, { priceCents: parsed.success ? parsed.data : null })
    if (parsed.success) setPriceText(centsToPriceInput(parsed.data))
  }

  return (
    <li
      className={cn(
        'flex flex-col gap-3 rounded-xl border p-3 sm:p-4',
        hasError ? 'border-destructive/50 bg-destructive/5' : 'border-border',
      )}
    >
      <div className="flex items-start gap-2">
        <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[minmax(0,1fr)_8rem]">
          <Input
            aria-label="Nombre del plato"
            placeholder="Nombre del plato"
            value={dish.name}
            onChange={(event) => onChange(dish.id, { name: event.target.value })}
            aria-invalid={issues.includes('missing-name') || issues.includes('name-too-long') ? true : undefined}
            aria-describedby={visibleIssues.length > 0 || priceError ? messageId : undefined}
            className="font-medium"
          />
          <Input
            aria-label={`Precio de ${dishLabel}`}
            placeholder="0.00"
            inputMode="decimal"
            autoComplete="off"
            value={priceText}
            onChange={(event) => setPriceText(event.target.value)}
            onBlur={commitPrice}
            startAddon="S/"
            aria-invalid={priceError || issues.includes('missing-price') || issues.includes('price-too-high') ? true : undefined}
            aria-describedby={visibleIssues.length > 0 || priceError ? messageId : undefined}
            className="tabular-nums"
          />
        </div>
        <Button
          variant="ghost"
          color="neutral"
          size="icon-lg"
          aria-label={`Quitar ${dishLabel}`}
          onClick={() => onRemove(dish.id)}
          className="text-muted-foreground hover:text-destructive shrink-0"
        >
          <Trash2 />
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem] sm:pr-13">
        <Textarea
          aria-label={`Descripción de ${dishLabel}`}
          placeholder="Descripción (opcional)"
          rows={2}
          value={dish.description}
          onChange={(event) => onChange(dish.id, { description: event.target.value })}
          aria-invalid={issues.includes('description-too-long') ? true : undefined}
          className="min-h-16"
        />
        <Select
          aria-label={`Categoría de ${dishLabel}`}
          options={categoryOptions}
          value={dish.categoryId}
          onValueChange={(categoryId) => onChange(dish.id, { categoryId })}
        />
      </div>
      {(visibleIssues.length > 0 || priceError) && (
        <ul id={messageId} className="flex flex-col gap-1 text-xs">
          {priceError && (
            <li className="text-destructive flex items-start gap-1.5">
              <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
              {priceError}
            </li>
          )}
          {visibleIssues.map((issue) => {
            const isBlocking = isDishIssueBlocking(issue)
            return (
              <li key={issue} className={cn('flex items-start gap-1.5', isBlocking ? 'text-destructive' : 'text-foreground')}>
                {isBlocking ? (
                  <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
                ) : (
                  <TriangleAlert aria-hidden className="text-warning mt-px size-3.5 shrink-0" />
                )}
                {dishIssueMessages[issue]}
              </li>
            )
          })}
        </ul>
      )}
    </li>
  )
}
