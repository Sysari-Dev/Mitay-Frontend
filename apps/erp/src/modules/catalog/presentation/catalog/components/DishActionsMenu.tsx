'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Ellipsis, Pencil, Trash2 } from 'lucide-react'
import type { Dish } from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@mitay/ui/organisms/dropdown-menu'

type DishActionsMenuProps = {
  dish: Dish
  onDelete: (dishId: string) => void
  triggerClassName?: string
}

export function DishActionsMenu({ dish, onDelete, triggerClassName }: DishActionsMenuProps) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" color="neutral" size="icon" aria-label={`Acciones de ${dish.name}`} className={triggerClassName}>
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href={`/catalog/dishes/${dish.id}`}>
              <Pencil aria-hidden />
              Editar plato
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem tone="destructive" onSelect={() => setIsConfirmingDelete(true)}>
            <Trash2 aria-hidden />
            Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={isConfirmingDelete}
        onOpenChange={setIsConfirmingDelete}
        title={`¿Eliminar "${dish.name}"?`}
        description="Dejará de aparecer en tu carta. Si fue un error, podrás crearlo de nuevo."
        confirmLabel="Eliminar plato"
        onConfirm={() => onDelete(dish.id)}
      />
    </>
  )
}
