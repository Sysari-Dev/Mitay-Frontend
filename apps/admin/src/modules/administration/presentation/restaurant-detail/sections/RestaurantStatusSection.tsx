'use client'

import type { ManagedRestaurant } from '@mitay/core/administration'
import { AccountStatusCard, type AccountStatusCopy } from '@/modules/administration/presentation/shared/components/AccountStatusCard'
import type { AccountModerationController } from '@/modules/administration/presentation/shared/hooks/useAccountModeration'

function restaurantStatusCopy(name: string): AccountStatusCopy {
  return {
    activeDescription: 'Activo: aparece en la app y en la web y puede recibir pedidos.',
    suspendedDescription: 'Suspendido: no aparece en la app ni en la web y no recibe pedidos.',
    suspendLabel: 'Suspender restaurante',
    reactivateLabel: 'Reactivar restaurante',
    reactivateTitle: `¿Reactivar ${name}?`,
    reactivateDescription:
      'Volverá a aparecer en la app y en la web, y los clientes podrán iniciar pedidos otra vez. El motivo de la suspensión se borra.',
    changeMessages: {
      suspended: 'Restaurante suspendido. Ya no aparece en MITAY.',
      reactivated: 'Restaurante reactivado. Vuelve a aparecer en MITAY.',
    },
    suspendDialog: {
      title: `¿Suspender ${name}?`,
      consequences: [
        'Deja de aparecer en la app y en la web de MITAY',
        'Los clientes no pueden iniciar pedidos',
        'El propietario conserva el acceso al panel y ve el motivo',
        'Puedes reactivarlo cuando quieras; no se borra nada',
      ],
      reasonHint: 'El propietario lo verá en su panel. Sé claro sobre qué debe corregir.',
      reasonPlaceholder: 'Ej.: Las fotos de la carta son de otro restaurante.',
      submitLabel: 'Suspender restaurante',
      formLabel: 'Suspender restaurante',
    },
  }
}

export function RestaurantStatusSection({ moderation }: { moderation: AccountModerationController<ManagedRestaurant> }) {
  const { account: restaurant, lastChange } = moderation
  return (
    <AccountStatusCard
      suspension={restaurant.suspension}
      lastChange={lastChange}
      copy={restaurantStatusCopy(restaurant.name)}
      onSuspend={moderation.suspend}
      onReactivate={moderation.reactivate}
    />
  )
}
