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
import { useSuspendAccountForm } from '@/modules/administration/presentation/shared/hooks/useSuspendAccountForm'

export type SuspendAccountCopy = {
  title: string
  consequences: string[]
  reasonHint: string
  reasonPlaceholder: string
  submitLabel: string
  formLabel: string
}

type SuspendAccountDialogProps = {
  copy: SuspendAccountCopy
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuspend: (reason: string) => void
}

export function SuspendAccountDialog({ copy, open, onOpenChange, onSuspend }: SuspendAccountDialogProps) {
  const { form, onSubmit } = useSuspendAccountForm((reason) => {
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
          <DialogTitle>{copy.title}</DialogTitle>
          <DialogDescription>Mientras esté suspendido:</DialogDescription>
        </DialogHeader>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
          {copy.consequences.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <form noValidate onSubmit={onSubmit} aria-label={copy.formLabel} className="flex flex-col gap-5">
          <FormField
            label="Motivo"
            hint={copy.reasonHint}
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
                placeholder={copy.reasonPlaceholder}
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
              {isSaving ? 'Suspendiendo…' : copy.submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
