import { Mail, Phone, UserRound } from 'lucide-react'
import type { RestaurantOwner } from '@mitay/core/administration'
import { formatPeruvianPhone } from '@mitay/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { DetailRows, detailLinkClassName } from '@/modules/administration/presentation/restaurant-detail/components/DetailRows'

export function RestaurantOwnerSection({ owner }: { owner: RestaurantOwner }) {
  const rows = [
    { label: 'Nombre', icon: UserRound, value: owner.fullName },
    {
      label: 'Correo',
      icon: Mail,
      value: (
        <a href={`mailto:${owner.email}`} className={detailLinkClassName}>
          {owner.email}
        </a>
      ),
    },
    {
      label: 'Celular',
      icon: Phone,
      value: (
        <a href={`tel:+51${owner.phone}`} className={detailLinkClassName}>
          {formatPeruvianPhone(owner.phone)}
        </a>
      ),
    },
  ]
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Propietario</CardTitle>
          <CardDescription>Titular de la cuenta que administra el restaurante en el panel.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <DetailRows rows={rows} />
      </CardContent>
    </Card>
  )
}
