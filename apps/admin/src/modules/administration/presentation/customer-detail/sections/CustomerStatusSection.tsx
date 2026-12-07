'use client'

import type { ManagedCustomer } from '@mitay/core/administration'
import { AccountStatusCard, type AccountStatusCopy } from '@/modules/administration/presentation/shared/components/AccountStatusCard'
import type { AccountModerationController } from '@/modules/administration/presentation/shared/hooks/useAccountModeration'

function customerStatusCopy(name: string): AccountStatusCopy {
  return {
    activeDescription: 'Activo: puede usar la app e iniciar pedidos.',
    suspendedDescription: 'Suspendido: no puede ingresar a la app ni iniciar pedidos.',
    suspendLabel: 'Suspender cuenta',
    reactivateLabel: 'Reactivar cuenta',
    reactivateTitle: `¿Reactivar la cuenta de ${name}?`,
    reactivateDescription: 'Podrá volver a ingresar a la app e iniciar pedidos. El motivo de la suspensión se borra.',
    changeMessages: {
      suspended: 'Cuenta suspendida. Ya no puede usar la app.',
      reactivated: 'Cuenta reactivada. Ya puede usar la app.',
    },
    suspendDialog: {
      title: `¿Suspender la cuenta de ${name}?`,
      consequences: [
        'No puede ingresar a la app ni iniciar pedidos',
        'Al intentar ingresar ve que su cuenta está suspendida',
        'Sus datos y su historial se conservan',
        'Puedes reactivarla cuando quieras',
      ],
      reasonHint: 'Queda en el registro del equipo de Sysari. Describe qué pasó y a quién afectó.',
      reasonPlaceholder: 'Ej.: Inició pedidos falsos a varios restaurantes y lo reportaron.',
      submitLabel: 'Suspender cuenta',
      formLabel: 'Suspender cuenta del cliente',
    },
  }
}

export function CustomerStatusSection({ moderation }: { moderation: AccountModerationController<ManagedCustomer> }) {
  const { account: customer, lastChange } = moderation
  return (
    <AccountStatusCard
      suspension={customer.suspension}
      lastChange={lastChange}
      copy={customerStatusCopy(customer.fullName)}
      onSuspend={moderation.suspend}
      onReactivate={moderation.reactivate}
    />
  )
}
