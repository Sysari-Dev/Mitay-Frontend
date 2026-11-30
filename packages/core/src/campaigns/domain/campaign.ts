import { z } from 'zod'
import { addDays, dayOfWeek, daysBetween, isDateKey, type DateKey } from '../../shared-kernel/calendarDate'
import { megabytesToBytes, validateImageFile, type ImageFileInfo } from '../../shared-kernel/imageFile'

export type CampaignStatus = 'scheduled' | 'active' | 'expired'

export type CampaignStatusFilter = CampaignStatus | 'all'

export type Campaign = {
  id: string
  title: string
  description: string | null
  bannerUrl: string | null
  squareImageUrl: string | null
  startsOn: DateKey
  endsOn: DateKey
}

export type CampaignTiming =
  | { status: 'scheduled'; daysUntilStart: number; durationDays: number }
  | { status: 'active'; daysLeft: number; durationDays: number }
  | { status: 'expired'; daysSinceEnd: number; durationDays: number }

export type CampaignDatePresetId = 'today' | 'weekend' | 'week' | 'two-weeks' | 'month'

export type CampaignDatePreset = {
  id: CampaignDatePresetId
  startsOn: DateKey
  endsOn: DateKey
}

export const CAMPAIGN_TITLE_MAX_LENGTH = 60
export const CAMPAIGN_DESCRIPTION_MAX_LENGTH = 200
export const CAMPAIGN_MAX_DURATION_DAYS = 90
export const CAMPAIGN_IMAGE_MAX_BYTES = megabytesToBytes(5)

const SATURDAY = 6
const SUNDAY = 0
const STATUS_ORDER: Record<CampaignStatus, number> = { active: 0, scheduled: 1, expired: 2 }

export function getCampaignDurationDays(campaign: Pick<Campaign, 'startsOn' | 'endsOn'>): number {
  return daysBetween(campaign.startsOn, campaign.endsOn) + 1
}

export function getCampaignStatus(campaign: Pick<Campaign, 'startsOn' | 'endsOn'>, today: DateKey): CampaignStatus {
  if (today < campaign.startsOn) return 'scheduled'
  if (today > campaign.endsOn) return 'expired'
  return 'active'
}

export function isCampaignVisibleToPublic(campaign: Pick<Campaign, 'startsOn' | 'endsOn'>, today: DateKey): boolean {
  return getCampaignStatus(campaign, today) === 'active'
}

export function getCampaignTiming(campaign: Pick<Campaign, 'startsOn' | 'endsOn'>, today: DateKey): CampaignTiming {
  const durationDays = getCampaignDurationDays(campaign)
  const status = getCampaignStatus(campaign, today)
  if (status === 'scheduled') return { status, daysUntilStart: daysBetween(today, campaign.startsOn), durationDays }
  if (status === 'expired') return { status, daysSinceEnd: daysBetween(campaign.endsOn, today), durationDays }
  return { status, daysLeft: daysBetween(today, campaign.endsOn) + 1, durationDays }
}

export function sortCampaigns(campaigns: readonly Campaign[], today: DateKey): Campaign[] {
  return [...campaigns].sort((first, second) => {
    const firstStatus = getCampaignStatus(first, today)
    const secondStatus = getCampaignStatus(second, today)
    if (firstStatus !== secondStatus) return STATUS_ORDER[firstStatus] - STATUS_ORDER[secondStatus]
    if (firstStatus === 'active') return first.endsOn.localeCompare(second.endsOn)
    if (firstStatus === 'scheduled') return first.startsOn.localeCompare(second.startsOn)
    return second.endsOn.localeCompare(first.endsOn)
  })
}

export function filterCampaignsByStatus(
  campaigns: readonly Campaign[],
  filter: CampaignStatusFilter,
  today: DateKey,
): Campaign[] {
  if (filter === 'all') return [...campaigns]
  return campaigns.filter((campaign) => getCampaignStatus(campaign, today) === filter)
}

export function countCampaignsByStatus(
  campaigns: readonly Campaign[],
  today: DateKey,
): Record<CampaignStatusFilter, number> {
  const counts: Record<CampaignStatusFilter, number> = { all: campaigns.length, active: 0, scheduled: 0, expired: 0 }
  for (const campaign of campaigns) counts[getCampaignStatus(campaign, today)] += 1
  return counts
}

export function endCampaignNow(campaign: Campaign, today: DateKey): Campaign {
  const endsOn = addDays(today, -1)
  return { ...campaign, endsOn, startsOn: campaign.startsOn < endsOn ? campaign.startsOn : endsOn }
}

export function getCampaignDatePresets(today: DateKey): CampaignDatePreset[] {
  const weekday = dayOfWeek(today)
  const weekendStart = weekday === SATURDAY || weekday === SUNDAY ? today : addDays(today, SATURDAY - weekday)
  const weekendEnd = weekday === SUNDAY ? today : addDays(weekendStart, 1)
  return [
    { id: 'today', startsOn: today, endsOn: today },
    { id: 'weekend', startsOn: weekendStart, endsOn: weekendEnd },
    { id: 'week', startsOn: today, endsOn: addDays(today, 6) },
    { id: 'two-weeks', startsOn: today, endsOn: addDays(today, 13) },
    { id: 'month', startsOn: today, endsOn: addDays(today, 29) },
  ]
}

export function validateCampaignImage(file: ImageFileInfo): string | null {
  return validateImageFile(file, CAMPAIGN_IMAGE_MAX_BYTES)
}

const dateKeySchema = (requiredMessage: string) =>
  z.string().min(1, requiredMessage).refine(isDateKey, 'Elige una fecha válida')

export function createCampaignFormSchema(today: DateKey) {
  return z
    .object({
      title: z
        .string()
        .trim()
        .min(1, 'Escribe el título del evento')
        .min(3, 'Debe tener al menos 3 caracteres')
        .max(CAMPAIGN_TITLE_MAX_LENGTH, `Máximo ${CAMPAIGN_TITLE_MAX_LENGTH} caracteres`),
      description: z
        .string()
        .trim()
        .max(CAMPAIGN_DESCRIPTION_MAX_LENGTH, `Máximo ${CAMPAIGN_DESCRIPTION_MAX_LENGTH} caracteres`),
      bannerUrl: z
        .string()
        .nullable()
        .refine((value) => value !== null, 'Sube el banner del evento'),
      squareImageUrl: z.string().nullable(),
      startsOn: dateKeySchema('Elige la fecha de inicio'),
      endsOn: dateKeySchema('Elige la fecha de fin'),
    })
    .superRefine((values, context) => {
      if (!isDateKey(values.startsOn) || !isDateKey(values.endsOn)) return
      if (values.endsOn < values.startsOn) {
        context.addIssue({ code: 'custom', path: ['endsOn'], message: 'Debe ser igual o posterior a la fecha de inicio' })
        return
      }
      if (values.endsOn < today) {
        context.addIssue({ code: 'custom', path: ['endsOn'], message: 'Esta fecha ya pasó; elige hoy o una fecha futura' })
        return
      }
      if (getCampaignDurationDays(values) > CAMPAIGN_MAX_DURATION_DAYS) {
        context.addIssue({
          code: 'custom',
          path: ['endsOn'],
          message: `Un evento dura como máximo ${CAMPAIGN_MAX_DURATION_DAYS} días`,
        })
      }
    })
}

export type CampaignFormInput = z.input<ReturnType<typeof createCampaignFormSchema>>
export type CampaignFormValues = z.output<ReturnType<typeof createCampaignFormSchema>>
