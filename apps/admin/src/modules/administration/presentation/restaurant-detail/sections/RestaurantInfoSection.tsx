import { CalendarDays, MapPin, MessageCircle } from 'lucide-react'
import type { ManagedRestaurant } from '@mitay/core/administration'
import { formatPeruvianPhone, toWhatsAppUrl } from '@mitay/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { formatAdminDate } from '@/modules/administration/presentation/shared/adminCopy'
import { DetailRows, detailLinkClassName } from '@/modules/administration/presentation/shared/components/DetailRows'

export function RestaurantInfoSection({ restaurant }: { restaurant: ManagedRestaurant }) {
  const whatsAppUrl = toWhatsAppUrl(restaurant.whatsapp)
  const rows = [
    { label: 'Dirección', icon: MapPin, value: restaurant.address },
    {
      label: 'WhatsApp de pedidos',
      icon: MessageCircle,
      value: whatsAppUrl ? (
        <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className={detailLinkClassName}>
          {formatPeruvianPhone(restaurant.whatsapp)}
        </a>
      ) : (
        restaurant.whatsapp
      ),
    },
    { label: 'Registrado', icon: CalendarDays, value: formatAdminDate(restaurant.registeredOn) },
  ]
  return (
    <Card>
      <CardHeader>
        <CardTitle>Restaurante</CardTitle>
      </CardHeader>
      <CardContent>
        <DetailRows rows={rows} />
      </CardContent>
    </Card>
  )
}
