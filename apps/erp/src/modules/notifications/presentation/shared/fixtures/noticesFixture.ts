import type { Notice } from '@mitay/core/notifications'

export const noticesFixture: Notice[] = [
  {
    id: 'notice-schedule',
    title: 'Completa tu horario de atención',
    message: 'Sin horario, los clientes no sabrán cuándo pueden pedirte. Agrégalo en Mi restaurante › Horario.',
    level: 'alert',
    createdAt: '2026-12-04T14:20:00.000Z',
    isRead: false,
  },
  {
    id: 'notice-pdf-import',
    title: 'Nuevo: sube tu carta en PDF',
    message: 'Ahora puedes cargar tu carta completa desde un PDF y revisarla antes de publicarla.',
    level: 'info',
    linkUrl: 'https://mitay.sysari.net/ayuda/carta-pdf',
    createdAt: '2026-12-04T09:05:00.000Z',
    isRead: false,
  },
  {
    id: 'notice-maintenance',
    title: 'Mantenimiento programado',
    message: 'El domingo 6 de diciembre, de 2:00 a 4:00 a. m., el panel puede estar lento por unos minutos.',
    level: 'alert',
    createdAt: '2026-12-03T22:40:00.000Z',
    isRead: false,
  },
  {
    id: 'notice-visible',
    title: 'Tu carta ya es visible en Abancay',
    message: 'Los clientes de Abancay ya pueden ver tus platos y enviarte pedidos por WhatsApp.',
    level: 'info',
    createdAt: '2026-12-01T16:00:00.000Z',
    isRead: true,
  },
  {
    id: 'notice-welcome',
    title: 'Te damos la bienvenida a MITAY',
    message: 'Completa tu perfil, sube tu carta y empieza a recibir pedidos sin pagar comisiones.',
    level: 'info',
    createdAt: '2026-11-20T15:00:00.000Z',
    isRead: true,
  },
]
