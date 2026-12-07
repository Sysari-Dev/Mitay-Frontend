import { CalendarDays, Clock, KeyRound, Mail, MapPin, ShoppingBag } from 'lucide-react'
import type { ManagedCustomer } from '@mitay/core/administration'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { formatAdminDate } from '@/modules/administration/presentation/shared/adminCopy'
import { DetailRows } from '@/modules/administration/presentation/shared/components/DetailRows'
import { formatDistrictName, signInMethodLabels } from '@/modules/administration/presentation/shared/customerCopy'

function formatOrderIntents(count: number): string {
  return count === 1 ? '1 pedido iniciado' : `${count} pedidos iniciados`
}

export function CustomerInfoSection({ customer }: { customer: ManagedCustomer }) {
  const rows = [
    { label: 'Correo', icon: Mail, value: customer.email },
    { label: 'Ingresa con', icon: KeyRound, value: signInMethodLabels[customer.signInMethod] },
    { label: 'Distrito', icon: MapPin, value: formatDistrictName(customer.districtName) },
    { label: 'Registrado', icon: CalendarDays, value: formatAdminDate(customer.registeredOn) },
    { label: 'Última actividad', icon: Clock, value: formatAdminDate(customer.lastActiveOn) },
    { label: 'Pedidos', icon: ShoppingBag, value: formatOrderIntents(customer.orderIntentCount) },
  ]
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Cuenta</CardTitle>
          <CardDescription>Solo lectura: el cliente edita sus datos desde la app.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <DetailRows rows={rows} />
      </CardContent>
    </Card>
  )
}
