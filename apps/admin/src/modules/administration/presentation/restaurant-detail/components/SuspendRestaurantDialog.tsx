'use client'

import { useWatch } from 'react-hook-form'
import { LoaderCircle } from 'lucide-react'
import { SUSPENSION_REASON_MAX_LENGTH } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Textarea } from '@mitay/ui/atoms/textarea'
import { FormField } from '@mitay/ui/molecules/form-field'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@mitay/ui/organisms/dialog'
import { useSuspendRestaurantForm } from '@/modules/administration/presentation/restaurant-detail/hooks/useSuspendRestaurantForm'

const consequences = [
  'Deja de aparecer en la app y en la web de MITAY',
  'Los clientes no pueden iniciar pedidos',
  'El propietario conserva el acceso al panel y ve el motivo',
  'Puedes reactivarlo cuando quieras; no se borra nada',
]

type SuspendRestaurantDialogProps = {
  restaurantName: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuspend: (reason: string) => void
}

export function SuspendRestaurantDialog({ restaurantName, open, onOpenChange, onSuspend }: SuspendRestaurantDialogProps) {
  const { form, onSubmit } = useSuspendRestaurantForm((reason) => {
    onSuspend(reason)
    onOpenChange(false)
  })
  const { register, control, formState } = form
  const reason = useWatch({ control, name: 'reason' })
  const isSaving = formState.isSubmitting
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isSaving) return
        if (!nextOpen) form.reset()
        onOpenChange(nextOpen)
      }}
    >
      <DialogContent hasCloseButton={!isSaving}>
        <DialogHeader>
          <DialogTitle>¿Suspender {restaurantName}?</DialogTitle>
          <DialogDescription>Mientras esté suspendido:</DialogDescription>
        </DialogHeader>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
          {consequences.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <form noValidate onSubmit={onSubmit} aria-label="Suspender restaurante" className="flex flex-col gap-5">
          <FormField
            label="Motivo"
            hint="El propietario lo verá en su panel. Sé claro sobre qué debe corregir."
            error={formState.errors.reason?.message}
            counter={`${reason.length}/${SUSPENSION_REASON_MAX_LENGTH}`}
          >
            {(fieldControl) => (
              <Textarea
                {...fieldControl}
                {...register('reason')}
                rows={4}
                maxLength={SUSPENSION_REASON_MAX_LENGTH}
                disabled={isSaving}
                placeholder="Ej.: Las fotos de la carta son de otro restaurante."
              />
            )}
          </FormField>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" color="neutral" disabled={isSaving}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" color="destructive" disabled={isSaving}>
              {isSaving && <LoaderCircle aria-hidden className="animate-spin" />}
              {isSaving ? 'Suspendiendo…' : 'Suspender restaurante'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
