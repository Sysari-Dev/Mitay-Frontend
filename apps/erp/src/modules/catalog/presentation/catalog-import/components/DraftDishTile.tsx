import { CircleAlert, Pencil, TriangleAlert } from 'lucide-react'
import { isDishIssueBlocking, type MenuDraftDish, type MenuDraftDishIssue } from '@mitay/core/catalog'
import { cn } from '@mitay/ui/lib/utils'
import { formatPEN } from '@mitay/utils'

type DraftDishTileProps = {
  dish: MenuDraftDish
  issues: readonly MenuDraftDishIssue[]
  onEdit: (dishId: string, trigger: HTMLElement) => void
}

export function DraftDishTile({ dish, issues, onEdit }: DraftDishTileProps) {
  const hasError = issues.some(isDishIssueBlocking)
  const hasWarning = !hasError && issues.length > 0
  const name = dish.name.trim()
  return (
    <li>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => onEdit(dish.id, event.currentTarget)}
        className={cn(
          'focus-visible:ring-ring bg-card hover:bg-accent flex h-full min-h-28 w-full cursor-pointer flex-col gap-1.5 rounded-xl border p-3 text-left transition-colors outline-none focus-visible:ring-2 motion-reduce:transition-none',
          hasError ? 'border-destructive/50 bg-destructive/5' : 'border-border',
        )}
      >
        <span className={cn('line-clamp-2 text-sm leading-snug font-semibold', !name && 'text-muted-foreground italic')}>
          {name || 'Sin nombre'}
        </span>
        {dish.description.trim() && (
          <span className="text-muted-foreground line-clamp-2 hidden text-xs sm:block">{dish.description}</span>
        )}
        <span className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-1">
          {dish.priceCents === null ? (
            <span className="text-destructive text-sm font-medium">Sin precio</span>
          ) : (
            <span className="text-sm font-semibold tabular-nums">{formatPEN(dish.priceCents)}</span>
          )}
          {hasError && (
            <span className="text-destructive flex items-center gap-1 text-xs font-medium">
              <CircleAlert aria-hidden className="size-3.5" />
              Corregir
            </span>
          )}
          {hasWarning && (
            <span className="text-foreground flex items-center gap-1 text-xs">
              <TriangleAlert aria-hidden className="text-warning size-3.5" />
              Revisar
            </span>
          )}
          {!hasError && !hasWarning && <Pencil aria-hidden className="text-muted-foreground size-3.5" />}
        </span>
      </button>
    </li>
  )
}
