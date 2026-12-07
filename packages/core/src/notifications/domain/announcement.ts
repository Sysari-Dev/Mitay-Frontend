import { z } from 'zod'
import { requiredTextSchema } from '../../shared-kernel/validation'
import type { NoticeLevel } from './notice'

export type AnnouncementAudience = { kind: 'all' } | { kind: 'restaurant'; restaurantId: string; restaurantName: string }

export type AnnouncementOrigin = 'manual' | 'system'

export type Announcement = {
  id: string
  title: string
  message: string
  level: NoticeLevel
  linkUrl: string | null
  audience: AnnouncementAudience
  origin: AnnouncementOrigin
  sentAt: string
  recipientCount: number
  readCount: number
  withdrawnAt: string | null
}

export type AnnouncementAudienceFilter = 'all' | 'broadcast' | 'direct'

export type AnnouncementSearch = {
  query: string
  audience: AnnouncementAudienceFilter
}

export const ANNOUNCEMENT_TITLE_MAX_LENGTH = 80

export const ANNOUNCEMENT_MESSAGE_MAX_LENGTH = 500

export const ANNOUNCEMENT_LINK_MAX_LENGTH = 300

const HTTPS_URL_PATTERN = /^https:\/\/[\p{L}\d-]+(\.[\p{L}\d-]+)+(:\d+)?([/?#]\S*)?$/iu

function isHttpsUrl(value: string): boolean {
  return HTTPS_URL_PATTERN.test(value)
}

export const announcementFormSchema = z
  .object({
    audience: z.enum(['all', 'restaurant']),
    restaurantId: z.string(),
    level: z.enum(['info', 'alert']),
    title: requiredTextSchema({ requiredMessage: 'Escribe un título', min: 5, max: ANNOUNCEMENT_TITLE_MAX_LENGTH }),
    message: requiredTextSchema({ requiredMessage: 'Escribe el mensaje', min: 10, max: ANNOUNCEMENT_MESSAGE_MAX_LENGTH }),
    linkUrl: z
      .string()
      .trim()
      .max(ANNOUNCEMENT_LINK_MAX_LENGTH, `Máximo ${ANNOUNCEMENT_LINK_MAX_LENGTH} caracteres`)
      .refine((value) => value === '' || isHttpsUrl(value), 'Pega un enlace completo que empiece con https://'),
  })
  .superRefine((values, context) => {
    if (values.audience === 'restaurant' && !values.restaurantId) {
      context.addIssue({ code: 'custom', path: ['restaurantId'], message: 'Elige el restaurante' })
    }
  })

export type AnnouncementFormInput = z.input<typeof announcementFormSchema>

export type AnnouncementFormValues = z.output<typeof announcementFormSchema>

export type AnnouncementRequest = {
  audience: { kind: 'all' } | { kind: 'restaurant'; restaurantId: string }
  level: NoticeLevel
  title: string
  message: string
  linkUrl: string | null
}

export function toAnnouncementRequest(values: AnnouncementFormValues): AnnouncementRequest {
  return {
    audience: values.audience === 'all' ? { kind: 'all' } : { kind: 'restaurant', restaurantId: values.restaurantId },
    level: values.level,
    title: values.title,
    message: values.message,
    linkUrl: values.linkUrl || null,
  }
}

function normalizeForSearch(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-PE').trim()
}

function matchesAudience(announcement: Announcement, filter: AnnouncementAudienceFilter): boolean {
  if (filter === 'broadcast') return announcement.audience.kind === 'all'
  if (filter === 'direct') return announcement.audience.kind === 'restaurant'
  return true
}

function matchesQuery(announcement: Announcement, query: string): boolean {
  const normalizedQuery = normalizeForSearch(query)
  if (!normalizedQuery) return true
  const restaurantName = announcement.audience.kind === 'restaurant' ? announcement.audience.restaurantName : ''
  return [announcement.title, announcement.message, restaurantName].some((field) =>
    normalizeForSearch(field).includes(normalizedQuery),
  )
}

export function searchAnnouncements(announcements: Announcement[], search: AnnouncementSearch): Announcement[] {
  return announcements
    .filter((announcement) => matchesAudience(announcement, search.audience))
    .filter((announcement) => matchesQuery(announcement, search.query))
    .sort((first, second) => Date.parse(second.sentAt) - Date.parse(first.sentAt))
}

export function countAnnouncementsByAudience(announcements: Announcement[]): Record<AnnouncementAudienceFilter, number> {
  const broadcast = announcements.filter((announcement) => announcement.audience.kind === 'all').length
  return { all: announcements.length, broadcast, direct: announcements.length - broadcast }
}

export function canWithdrawAnnouncement(announcement: Pick<Announcement, 'origin' | 'withdrawnAt'>): boolean {
  return announcement.origin === 'manual' && announcement.withdrawnAt === null
}

export function withdrawAnnouncement(announcement: Announcement, withdrawnAt: string): Announcement {
  if (!canWithdrawAnnouncement(announcement)) throw new Error('ANNOUNCEMENT_NOT_WITHDRAWABLE')
  return { ...announcement, withdrawnAt }
}

export function getReadShare(announcement: Pick<Announcement, 'readCount' | 'recipientCount'>): number {
  if (announcement.recipientCount === 0) return 0
  return Math.min(announcement.readCount / announcement.recipientCount, 1)
}
