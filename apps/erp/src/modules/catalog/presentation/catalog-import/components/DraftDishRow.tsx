'use client'

import { Trash2 } from 'lucide-react'
import { isDishIssueBlocking, type MenuDraftDish, type MenuDraftDishIssue } from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import type { SelectOption } from '@mitay/ui/atoms/select'
import { cn } from '@mitay/ui/lib/utils'
import { DraftDishFields, draftDishLabel } from '@/modules/catalog/presentation/catalog-import/components/DraftDishFields'

type DraftDishRowProps = {
  dish: MenuDraftDish
  issues: readonly MenuDraftDishIssue[]
  categoryOptions: SelectOption[]
  onChange: (dishId: string, changes: Partial<Omit<MenuDraftDish, 'id'>>) => void
  onRemove: (dishId: string) => void
}

export function DraftDishRow({ dish, issues, categoryOptions, onChange, onRemove }: DraftDishRowProps) {
  const hasError = issues.some(isDishIssueBlocking)
  return (
    <li
      className={cn(
        'flex flex-col gap-3 rounded-xl border p-3 sm:p-4',
        hasError ? 'border-destructive/50 bg-destructive/5' : 'border-border',
      )}
    >
      <DraftDishFields
        dish={dish}
        issues={issues}
        categoryOptions={categoryOptions}
        onChange={onChange}
        trailingAction={
          <Button
            variant="ghost"
            color="neutral"
            size="icon-lg"
            aria-label={`Quitar ${draftDishLabel(dish)}`}
            onClick={() => onRemove(dish.id)}
            className="text-muted-foreground hover:text-destructive shrink-0"
          >
            <Trash2 />
          </Button>
        }
      />
    </li>
  )
}
