import Link from 'next/link'
import { LoaderCircle } from 'lucide-react'

import { Button } from '@mitay/ui/atoms/button'

type FormActionsBarProps = {
  isDirty: boolean
  isSubmitting: boolean
  submitLabel?: string
  submittingLabel?: string
  idleMessage?: string
  dirtyMessage?: string
} & ({ cancelHref: string; onDiscard?: never } | { onDiscard: () => void; cancelHref?: never })

function FormActionsBar({
  isDirty,
  isSubmitting,
  submitLabel = 'Guardar cambios',
  submittingLabel = 'Guardando…',
  idleMessage = 'No hay cambios por guardar',
  dirtyMessage = 'Tienes cambios sin guardar',
  cancelHref,
  onDiscard,
}: FormActionsBarProps) {
  return (
    <div className="bg-background/95 border-border sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t px-4 py-3 backdrop-blur sm:mx-0 sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:border sm:px-5">
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {isDirty ? dirtyMessage : idleMessage}
      </p>
      <div className="flex gap-3">
        {cancelHref ? (
          <Button asChild variant="outline" color="neutral" className="flex-1 sm:flex-none">
            <Link href={cancelHref}>Cancelar</Link>
          </Button>
        ) : (
          <Button
            variant="outline"
            color="neutral"
            disabled={!isDirty || isSubmitting}
            onClick={onDiscard}
            className="flex-1 sm:flex-none"
          >
            Descartar
          </Button>
        )}
        <Button type="submit" disabled={!isDirty || isSubmitting} className="flex-1 sm:flex-none">
          {isSubmitting && <LoaderCircle aria-hidden className="animate-spin" />}
          {isSubmitting ? submittingLabel : submitLabel}
        </Button>
      </div>
    </div>
  )
}

export { FormActionsBar, type FormActionsBarProps }
