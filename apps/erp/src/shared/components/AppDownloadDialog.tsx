'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@mitay/ui/organisms/dialog'
import { AppDownloadQr } from '@/shared/components/AppDownloadQr'
import { AppStoreButtons } from '@/shared/components/AppStoreButtons'

type AppDownloadDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AppDownloadDialog({ open, onOpenChange }: AppDownloadDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Descarga la app MITAY</DialogTitle>
          <DialogDescription>
            Mira tu local como lo ven tus clientes. Escanea el código con la cámara de tu celular.
          </DialogDescription>
        </DialogHeader>
        <AppDownloadQr size={176} className="mx-auto" />
        <AppStoreButtons className="justify-center" />
      </DialogContent>
    </Dialog>
  )
}
