import type { Announcement } from '@mitay/core/notifications'

export type RecipientRestaurant = {
  id: string
  name: string
  isSuspended: boolean
}

export const recipientRestaurantsFixture: RecipientRestaurant[] = [
  { id: 'rst-001', name: 'Picantería Doña Juana', isSuspended: false },
  { id: 'rst-002', name: 'Pollería El Leñador', isSuspended: true },
  { id: 'rst-003', name: 'Cevichería Mar Azul', isSuspended: false },
  { id: 'rst-004', name: 'Chicharronería La Abanquinita', isSuspended: false },
  { id: 'rst-005', name: 'Pizzería Don Vito', isSuspended: true },
  { id: 'rst-006', name: 'Café Ampay', isSuspended: false },
  { id: 'rst-007', name: 'Chifa Gran Dragón', isSuspended: false },
]

export const announcementsFixture: Announcement[] = [
  {
    id: 'ann-006',
    title: 'Tu restaurante fue suspendido',
    message:
      'La carta publica fotos de otro restaurante. Cámbialas desde Carta y escríbenos para revisar tu cuenta y reactivarla.',
    level: 'alert',
    linkUrl: null,
    audience: { kind: 'restaurant', restaurantId: 'rst-002', restaurantName: 'Pollería El Leñador' },
    origin: 'system',
    sentAt: '2026-12-04T15:10:00.000Z',
    recipientCount: 1,
    readCount: 1,
    withdrawnAt: null,
  },
  {
    id: 'ann-005',
    title: 'Agrega fotos a tus platos',
    message:
      'El 70 % de los restaurantes de Abancay ya muestra fotos en su carta y reciben más pedidos. Súbelas desde Carta › Editar plato.',
    level: 'info',
    linkUrl: null,
    audience: { kind: 'restaurant', restaurantId: 'rst-006', restaurantName: 'Café Ampay' },
    origin: 'manual',
    sentAt: '2026-12-03T17:45:00.000Z',
    recipientCount: 1,
    readCount: 0,
    withdrawnAt: null,
  },
  {
    id: 'ann-004',
    title: 'La app MITAY ya está en Google Play',
    message: 'Tus clientes ya pueden descargarla y pedirte desde su celular. Comparte el enlace en tus redes y en tu local.',
    level: 'info',
    linkUrl: 'https://play.google.com/store/apps/details?id=net.sysari.mitay',
    audience: { kind: 'all' },
    origin: 'manual',
    sentAt: '2026-12-01T13:00:00.000Z',
    recipientCount: 7,
    readCount: 6,
    withdrawnAt: null,
  },
  {
    id: 'ann-003',
    title: 'Nuevo plan Plus: más eventos y analítica',
    message: 'Publica eventos sin límite y mira tus métricas de más de 30 días. Revisa los detalles en Mi cuenta › Plan.',
    level: 'info',
    linkUrl: null,
    audience: { kind: 'all' },
    origin: 'manual',
    sentAt: '2026-11-26T15:30:00.000Z',
    recipientCount: 6,
    readCount: 4,
    withdrawnAt: null,
  },
  {
    id: 'ann-002',
    title: 'Mantenimiento el domingo de 2:00 a 4:00 a. m.',
    message: 'El panel puede estar lento por unos minutos. Tus clientes seguirán viendo tu carta con normalidad.',
    level: 'alert',
    linkUrl: null,
    audience: { kind: 'all' },
    origin: 'manual',
    sentAt: '2026-11-20T22:00:00.000Z',
    recipientCount: 6,
    readCount: 3,
    withdrawnAt: null,
  },
  {
    id: 'ann-0015',
    title: 'Mantenimiento el sábado de 2:00 a 4:00 a. m.',
    message: 'El panel puede estar lento por unos minutos. Tus clientes seguirán viendo tu carta con normalidad.',
    level: 'alert',
    linkUrl: null,
    audience: { kind: 'all' },
    origin: 'manual',
    sentAt: '2026-11-20T21:40:00.000Z',
    recipientCount: 6,
    readCount: 1,
    withdrawnAt: '2026-11-20T21:55:00.000Z',
  },
  {
    id: 'ann-001',
    title: 'Tu restaurante fue suspendido',
    message: 'Los precios de la carta no coinciden con los del local. Actualízalos y escríbenos para reactivar tu cuenta.',
    level: 'alert',
    linkUrl: null,
    audience: { kind: 'restaurant', restaurantId: 'rst-005', restaurantName: 'Pizzería Don Vito' },
    origin: 'system',
    sentAt: '2026-11-18T12:20:00.000Z',
    recipientCount: 1,
    readCount: 1,
    withdrawnAt: null,
  },
]
