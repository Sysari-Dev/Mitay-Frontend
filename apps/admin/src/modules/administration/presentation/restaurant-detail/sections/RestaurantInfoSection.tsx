import { CalendarDays, Globe, MapPin, MessageCircle } from 'lucide-react'
import { getRestaurantAccountStatus, type ManagedRestaurant } from '@mitay/core/administration'
import { getPublicRestaurantPath } from '@mitay/core/restaurant'
import { formatPeruvianPhone, toWhatsAppUrl } from '@mitay/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { WEB_URL } from '@/shared/config/webUrl'
import { DetailRows, detailLinkClassName } from '@/modules/administration/presentation/restaurant-detail/components/DetailRows'
import { formatAdminDate } from '@/modules/administration/presentation/shared/restaurantCopy'

export function RestaurantInfoSection({ restaurant }: { restaurant: ManagedRestaurant }) {
  const whatsAppUrl = toWhatsAppUrl(restaurant.whatsapp)
  const publicUrl = `${WEB_URL}${getPublicRestaurantPath(restaurant.citySlug, restaurant.slug)}`
  const isSuspended = getRestaurantAccountStatus(restaurant) === 'suspended'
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
    {
      label: 'Página pública',
      icon: Globe,
      value: isSuspended ? (
        <span className="text-muted-foreground font-normal">Oculta mientras esté suspendido</span>
      ) : (
        <a href={publicUrl} target="_blank" rel="noopener noreferrer" className={detailLinkClassName}>
          Ver en MITAY
        </a>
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
