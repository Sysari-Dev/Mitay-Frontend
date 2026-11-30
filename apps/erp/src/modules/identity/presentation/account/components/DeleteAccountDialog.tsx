'use client'

import { useId, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { ACCOUNT_DELETION_CONFIRMATION_WORD, isAccountDeletionConfirmed } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { Input } from '@mitay/ui/atoms/input'
import { Label } from '@mitay/ui/atoms/label'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@mitay/ui/organisms/dialog'

const deletedData = [
  'Tu restaurante deja de aparecer en MITAY',
  'Tu carta, tus platos y tus campañas',
  'Tus métricas de pedidos',
  'Tu acceso a este panel',
]

type DeleteAccountDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  isDeleting: boolean
  onConfirm: () => void
}

export function DeleteAccountDialog({ open, onOpenChange, isDeleting, onConfirm }: DeleteAccountDialogProps) {
  const inputId = useId()
  const [typedText, setTypedText] = useState('')
  const isConfirmed = isAccountDeletionConfirmed(typedText)
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isDeleting) return
        if (!nextOpen) setTypedText('')
        onOpenChange(nextOpen)
      }}
    >
      <DialogContent hasCloseButton={!isDeleting}>
        <DialogHeader>
          <DialogTitle>¿Eliminar tu cuenta?</DialogTitle>
          <DialogDescription>Se borra todo y no se puede deshacer:</DialogDescription>
        </DialogHeader>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
          {deletedData.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            if (isConfirmed && !isDeleting) onConfirm()
          }}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={inputId}>
              Escribe <span className="font-semibold">{ACCOUNT_DELETION_CONFIRMATION_WORD}</span> para confirmar
            </Label>
            <Input
              id={inputId}
              value={typedText}
              onChange={(event) => setTypedText(event.target.value)}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              disabled={isDeleting}
            />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" color="neutral" disabled={isDeleting}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" color="destructive" disabled={!isConfirmed || isDeleting}>
              {isDeleting && <LoaderCircle aria-hidden className="animate-spin" />}
              {isDeleting ? 'Eliminando…' : 'Eliminar cuenta'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
