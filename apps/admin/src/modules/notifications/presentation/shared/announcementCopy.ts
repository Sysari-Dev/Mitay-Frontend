import type { AnnouncementAudience, NoticeLevel } from '@mitay/core/notifications'

export const noticeLevelLabels: Record<NoticeLevel, string> = {
  info: 'Información',
  alert: 'Importante',
}

export const ALL_RESTAURANTS_LABEL = 'Todos los restaurantes'

export function formatAudience(audience: AnnouncementAudience): string {
  return audience.kind === 'all' ? ALL_RESTAURANTS_LABEL : audience.restaurantName
}

const sentAtFormatter = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'America/Lima',
})

export function formatSentAt(sentAt: string): string {
  return sentAtFormatter.format(new Date(sentAt))
}
