'use client'

import { useState } from 'react'
import { Ban, CircleCheck, RotateCcw } from 'lucide-react'
import { getRestaurantAccountStatus } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { SuspendRestaurantDialog } from '@/modules/administration/presentation/restaurant-detail/components/SuspendRestaurantDialog'
import type { RestaurantModerationController } from '@/modules/administration/presentation/restaurant-detail/hooks/useRestaurantModeration'
import { formatAdminDate } from '@/modules/administration/presentation/shared/restaurantCopy'

const changeMessages = {
  suspended: 'Restaurante suspendido. Ya no aparece en MITAY.',
  reactivated: 'Restaurante reactivado. Vuelve a aparecer en MITAY.',
}

export function RestaurantStatusSection({ moderation }: { moderation: RestaurantModerationController }) {
  const [isSuspendOpen, setIsSuspendOpen] = useState(false)
  const [isReactivateOpen, setIsReactivateOpen] = useState(false)
  const { restaurant, lastChange } = moderation
  const isSuspended = getRestaurantAccountStatus(restaurant) === 'suspended'
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Estado</CardTitle>
          <CardDescription>
            {isSuspended
              ? 'Suspendido: no aparece en la app ni en la web y no recibe pedidos.'
              : 'Activo: aparece en la app y en la web y puede recibir pedidos.'}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {restaurant.suspension && (
          <div className="border-destructive/30 bg-destructive/5 flex flex-col gap-1 rounded-lg border p-4">
            <p className="text-sm font-medium">Motivo de la suspensión</p>
            <p className="text-sm">{restaurant.suspension.reason}</p>
            <p className="text-muted-foreground text-xs">Desde el {formatAdminDate(restaurant.suspension.suspendedOn)}</p>
          </div>
        )}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {isSuspended ? (
            <Button onClick={() => setIsReactivateOpen(true)} className="sm:self-start">
              <RotateCcw aria-hidden />
              Reactivar restaurante
            </Button>
          ) : (
            <Button variant="outline" color="destructive" onClick={() => setIsSuspendOpen(true)} className="sm:self-start">
              <Ban aria-hidden />
              Suspender restaurante
            </Button>
          )}
          <p role="status" className="text-sm">
            {lastChange && (
              <span className="flex items-start gap-1.5">
                <CircleCheck aria-hidden className="text-success mt-0.5 size-4 shrink-0" />
                {changeMessages[lastChange]}
              </span>
            )}
          </p>
        </div>
      </CardContent>
      <SuspendRestaurantDialog
        restaurantName={restaurant.name}
        open={isSuspendOpen}
        onOpenChange={setIsSuspendOpen}
        onSuspend={moderation.suspend}
      />
      <ConfirmDialog
        open={isReactivateOpen}
        onOpenChange={setIsReactivateOpen}
        title={`¿Reactivar ${restaurant.name}?`}
        description="Volverá a aparecer en la app y en la web, y los clientes podrán iniciar pedidos otra vez. El motivo de la suspensión se borra."
        confirmLabel="Reactivar"
        tone="primary"
        onConfirm={moderation.reactivate}
      />
    </Card>
  )
}
