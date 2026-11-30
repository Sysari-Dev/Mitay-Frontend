'use client'

import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { DeleteAccountDialog } from '@/modules/identity/presentation/account/components/DeleteAccountDialog'

type DeleteAccountSectionProps = {
  isDeleting: boolean
  isDisabled: boolean
  onDelete: () => void
}

export function DeleteAccountSection({ isDeleting, isDisabled, onDelete }: DeleteAccountSectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  return (
    <Card className="border-destructive/40">
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Eliminar cuenta</CardTitle>
          <CardDescription>Borra para siempre tu restaurante, tu carta, tus campañas y tus métricas.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Button variant="outline" color="destructive" disabled={isDisabled} onClick={() => setIsDialogOpen(true)}>
          <Trash2 aria-hidden />
          Eliminar mi cuenta
        </Button>
      </CardContent>
      <DeleteAccountDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} isDeleting={isDeleting} onConfirm={onDelete} />
    </Card>
  )
}
