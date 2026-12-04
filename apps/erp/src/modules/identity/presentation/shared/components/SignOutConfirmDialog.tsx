'use client'

import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'

type SignOutConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export function SignOutConfirmDialog({ open, onOpenChange, onConfirm }: SignOutConfirmDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="¿Cerrar sesión?"
      description="Saldrás del panel de tu restaurante en este dispositivo. Para volver, tendrás que ingresar otra vez."
      confirmLabel="Cerrar sesión"
      tone="primary"
      onConfirm={onConfirm}
    />
  )
}
