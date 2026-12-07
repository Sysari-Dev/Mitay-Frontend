import type { AnnouncementFormInput } from '@mitay/core/notifications'

export type AnnouncementTemplate = {
  id: string
  label: string
  values: Pick<AnnouncementFormInput, 'audience' | 'level' | 'title' | 'message' | 'linkUrl'>
}

export const announcementTemplates: AnnouncementTemplate[] = [
  {
    id: 'app-published',
    label: 'App publicada',
    values: {
      audience: 'all',
      level: 'info',
      title: 'La app MITAY ya está en Google Play',
      message: 'Tus clientes ya pueden descargarla y pedirte desde su celular. Comparte el enlace en tus redes y en tu local.',
      linkUrl: '',
    },
  },
  {
    id: 'new-plan',
    label: 'Nuevo plan',
    values: {
      audience: 'all',
      level: 'info',
      title: 'Nuevo plan Plus: más eventos y analítica',
      message: 'Con Plus publicas eventos sin límite y ves tus métricas de más de 30 días. Revisa los detalles en Mi cuenta › Plan.',
      linkUrl: '',
    },
  },
  {
    id: 'pay-per-event',
    label: 'Pago por evento',
    values: {
      audience: 'all',
      level: 'info',
      title: 'Ahora puedes pagar por cada evento',
      message: 'Si necesitas un evento extra este mes, puedes pagarlo aparte sin cambiar de plan. Hazlo desde Eventos › Nuevo evento.',
      linkUrl: '',
    },
  },
  {
    id: 'photos-tip',
    label: 'Consejo: fotos',
    values: {
      audience: 'restaurant',
      level: 'info',
      title: 'Agrega fotos a tus platos',
      message: 'El 70 % de los restaurantes ya muestra fotos en su carta y reciben más pedidos. Súbelas desde Carta › Editar plato.',
      linkUrl: '',
    },
  },
  {
    id: 'account-warning',
    label: 'Advertencia de cuenta',
    values: {
      audience: 'restaurant',
      level: 'alert',
      title: 'Revisa tu carta para evitar una suspensión',
      message: 'Encontramos datos que no coinciden con tu local. Corrígelos en los próximos 3 días o escríbenos si crees que es un error.',
      linkUrl: '',
    },
  },
]
