import { dateKeyToUtcDate, type DateKey } from '@mitay/core/shared-kernel'
import type { CampaignDatePresetId, CampaignStatus, CampaignTiming } from '@mitay/core/campaigns'

const dayMonthFormatter = new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dayMonthYearFormatter = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const longDateFormatter = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

export const campaignStatusLabels: Record<CampaignStatus, string> = {
  active: 'Activa',
  scheduled: 'Programada',
  expired: 'Vencida',
}

export const campaignVisibilityLabels: Record<CampaignStatus, string> = {
  active: 'Visible para el público',
  scheduled: 'Se publicará sola en su fecha',
  expired: 'Oculta para el público',
}

export const campaignDatePresetLabels: Record<CampaignDatePresetId, string> = {
  today: 'Solo hoy',
  weekend: 'Fin de semana',
  week: '7 días',
  'two-weeks': '15 días',
  month: '30 días',
}

export function formatDateKey(key: DateKey): string {
  return dayMonthFormatter.format(dateKeyToUtcDate(key))
}

export function formatLongDateKey(key: DateKey): string {
  return longDateFormatter.format(dateKeyToUtcDate(key))
}

export function formatDateRange(startsOn: DateKey, endsOn: DateKey): string {
  if (startsOn === endsOn) return formatDateKey(startsOn)
  if (startsOn.slice(0, 4) !== endsOn.slice(0, 4)) {
    return `${dayMonthYearFormatter.format(dateKeyToUtcDate(startsOn))} – ${dayMonthYearFormatter.format(dateKeyToUtcDate(endsOn))}`
  }
  if (startsOn.slice(0, 7) === endsOn.slice(0, 7)) return `${Number(startsOn.slice(8))} – ${formatDateKey(endsOn)}`
  return `${formatDateKey(startsOn)} – ${formatDateKey(endsOn)}`
}

export function formatDayCount(days: number): string {
  return days === 1 ? '1 día' : `${days} días`
}

export function describeCampaignTiming(timing: CampaignTiming): string {
  if (timing.status === 'active') {
    if (timing.daysLeft === 1) return 'Termina hoy'
    if (timing.daysLeft === 2) return 'Termina mañana'
    return `Quedan ${timing.daysLeft} días`
  }
  if (timing.status === 'scheduled') {
    return timing.daysUntilStart === 1 ? 'Empieza mañana' : `Empieza en ${timing.daysUntilStart} días`
  }
  return timing.daysSinceEnd === 1 ? 'Terminó ayer' : `Terminó hace ${timing.daysSinceEnd} días`
}
