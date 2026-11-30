'use client'

import { useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'

type MenuReviewActionsSectionProps = {
  dishCount: number
  errorCount: number
  canConfirm: boolean
  isSaving: boolean
  onConfirm: () => void
  onRestart: () => void
}

export function MenuReviewActionsSection({
  dishCount,
  errorCount,
  canConfirm,
  isSaving,
  onConfirm,
  onRestart,
}: MenuReviewActionsSectionProps) {
  const [isConfirmingRestart, setIsConfirmingRestart] = useState(false)
  const status =
    errorCount > 0
      ? `Corrige ${errorCount === 1 ? '1 dato' : `${errorCount} datos`} para continuar`
      : `${dishCount === 1 ? '1 plato listo' : `${dishCount} platos listos`} para agregar`
  return (
    <div className="bg-background/95 border-border sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:mx-0 sm:flex-row sm:items-center sm:justify-between sm:rounded-xl sm:border sm:px-5">
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {status}
      </p>
      <div className="flex gap-3">
        <Button
          variant="outline"
          color="neutral"
          disabled={isSaving}
          onClick={() => setIsConfirmingRestart(true)}
          className="flex-1 sm:flex-none"
        >
          Subir otro PDF
        </Button>
        <Button disabled={!canConfirm || isSaving} onClick={onConfirm} className="flex-1 sm:flex-none">
          {isSaving && <LoaderCircle aria-hidden className="animate-spin" />}
          {isSaving ? 'Guardando…' : 'Confirmar carta'}
        </Button>
      </div>
      <ConfirmDialog
        open={isConfirmingRestart}
        onOpenChange={setIsConfirmingRestart}
        title="¿Descartar esta revisión?"
        description="Perderás los cambios que hiciste y tendrás que subir el PDF de nuevo."
        confirmLabel="Descartar y subir otro"
        onConfirm={onRestart}
      />
    </div>
  )
}
