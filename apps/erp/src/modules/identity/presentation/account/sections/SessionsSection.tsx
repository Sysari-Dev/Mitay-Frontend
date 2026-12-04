'use client'

import { useState } from 'react'
import { LoaderCircle, LogOut, MonitorSmartphone } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import type { AccountController } from '@/modules/identity/presentation/account/hooks/useAccount'
import { SignOutConfirmDialog } from '@/modules/identity/presentation/shared/components/SignOutConfirmDialog'

type SessionsSectionProps = {
  pendingAction: AccountController['pendingAction']
  onSignOut: () => void
  onSignOutEverywhere: () => void
}

export function SessionsSection({ pendingAction, onSignOut, onSignOutEverywhere }: SessionsSectionProps) {
  const [isConfirming, setIsConfirming] = useState(false)
  const [isConfirmingSignOut, setIsConfirmingSignOut] = useState(false)
  const isBusy = pendingAction !== null
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sesiones</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 sm:flex-row">
        <Button variant="outline" color="neutral" disabled={isBusy} onClick={() => setIsConfirmingSignOut(true)}>
          {pendingAction === 'sign-out' ? <LoaderCircle aria-hidden className="animate-spin" /> : <LogOut aria-hidden />}
          {pendingAction === 'sign-out' ? 'Cerrando sesión…' : 'Cerrar sesión'}
        </Button>
        <Button variant="outline" color="neutral" disabled={isBusy} onClick={() => setIsConfirming(true)}>
          {pendingAction === 'sign-out-everywhere' ? (
            <LoaderCircle aria-hidden className="animate-spin" />
          ) : (
            <MonitorSmartphone aria-hidden />
          )}
          {pendingAction === 'sign-out-everywhere' ? 'Cerrando sesiones…' : 'Cerrar sesión en todos los dispositivos'}
        </Button>
      </CardContent>
      <SignOutConfirmDialog open={isConfirmingSignOut} onOpenChange={setIsConfirmingSignOut} onConfirm={onSignOut} />
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="¿Cerrar sesión en todos los dispositivos?"
        description="Se cerrará en todas partes, incluido este dispositivo. Tendrás que volver a ingresar."
        confirmLabel="Cerrar todas las sesiones"
        tone="primary"
        onConfirm={onSignOutEverywhere}
      />
    </Card>
  )
}
