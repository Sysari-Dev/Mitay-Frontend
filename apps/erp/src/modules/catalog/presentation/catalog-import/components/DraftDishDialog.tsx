'use client'

import { Trash2 } from 'lucide-react'
import type { MenuDraftDish, MenuDraftDishIssue } from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import type { SelectOption } from '@mitay/ui/atoms/select'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@mitay/ui/organisms/dialog'
import { DraftDishFields } from '@/modules/catalog/presentation/catalog-import/components/DraftDishFields'

type DraftDishDialogProps = {
  dish: MenuDraftDish | null
  issues: readonly MenuDraftDishIssue[]
  categoryOptions: SelectOption[]
  onChange: (dishId: string, changes: Partial<Omit<MenuDraftDish, 'id'>>) => void
  onRemove: (dishId: string) => void
  onClose: () => void
  returnFocusTo?: HTMLElement | null
}

export function DraftDishDialog({
  dish,
  issues,
  categoryOptions,
  onChange,
  onRemove,
  onClose,
  returnFocusTo,
}: DraftDishDialogProps) {
  return (
    <Dialog open={dish !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-2xl"
        onCloseAutoFocus={(event) => {
          if (!returnFocusTo?.isConnected) return
          event.preventDefault()
          returnFocusTo.focus()
        }}
      >
        <DialogHeader>
          <DialogTitle>{dish?.name.trim() ? 'Editar plato' : 'Nuevo plato'}</DialogTitle>
          <DialogDescription>Los cambios se aplican al momento en tu revisión.</DialogDescription>
        </DialogHeader>
        {dish && (
          <div className="flex flex-col gap-3">
            <DraftDishFields
              key={dish.id}
              dish={dish}
              issues={issues}
              categoryOptions={categoryOptions}
              onChange={onChange}
              autoFocusName={dish.name === ''}
            />
          </div>
        )}
        <DialogFooter className="sm:justify-between">
          <Button
            variant="ghost"
            color="destructive"
            onClick={() => {
              if (!dish) return
              onRemove(dish.id)
              onClose()
            }}
          >
            <Trash2 aria-hidden />
            Quitar plato
          </Button>
          <DialogClose asChild>
            <Button>Listo</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
