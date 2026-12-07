import { describe, expect, it } from 'vitest'
import {
  announcementFormSchema,
  canWithdrawAnnouncement,
  countAnnouncementsByAudience,
  getReadShare,
  searchAnnouncements,
  toAnnouncementRequest,
  withdrawAnnouncement,
  type Announcement,
  type AnnouncementFormInput,
} from './announcement'

const validForm: AnnouncementFormInput = {
  audience: 'all',
  restaurantId: '',
  level: 'info',
  title: 'La app MITAY ya está publicada',
  message: 'Tus clientes ya pueden descargarla desde Google Play.',
  linkUrl: '',
}

function errorFor(values: Partial<AnnouncementFormInput>, field: keyof AnnouncementFormInput) {
  const result = announcementFormSchema.safeParse({ ...validForm, ...values })
  return result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === field)?.message
}

function announcement(id: string, sentAt: string, overrides: Partial<Announcement> = {}): Announcement {
  return {
    id,
    title: `Aviso ${id}`,
    message: 'Mensaje de prueba',
    level: 'info',
    linkUrl: null,
    audience: { kind: 'all' },
    origin: 'manual',
    sentAt,
    recipientCount: 10,
    readCount: 4,
    withdrawnAt: null,
    ...overrides,
  }
}

describe('announcementFormSchema', () => {
  it('accepts a broadcast without a restaurant', () => {
    expect(announcementFormSchema.safeParse(validForm).success).toBe(true)
  })

  it('asks for the restaurant on a direct notice', () => {
    expect(errorFor({ audience: 'restaurant' }, 'restaurantId')).toBe('Elige el restaurante')
    expect(errorFor({ audience: 'restaurant', restaurantId: 'rst-001' }, 'restaurantId')).toBeUndefined()
  })

  it('validates title and message lengths', () => {
    expect(errorFor({ title: '  ' }, 'title')).toBe('Escribe un título')
    expect(errorFor({ message: 'Hola' }, 'message')).toBe('Debe tener al menos 10 caracteres')
  })

  it('accepts only complete https links', () => {
    expect(errorFor({ linkUrl: 'https://play.google.com/store/apps/details?id=pe.mitay' }, 'linkUrl')).toBeUndefined()
    expect(errorFor({ linkUrl: 'play.google.com' }, 'linkUrl')).toBe('Pega un enlace completo que empiece con https://')
    expect(errorFor({ linkUrl: 'http://mitay.pe' }, 'linkUrl')).toBe('Pega un enlace completo que empiece con https://')
  })
})

describe('toAnnouncementRequest', () => {
  it('sends everyone without a restaurant and an empty link as null', () => {
    expect(toAnnouncementRequest(announcementFormSchema.parse({ ...validForm, restaurantId: 'rst-001' }))).toEqual({
      audience: { kind: 'all' },
      level: 'info',
      title: 'La app MITAY ya está publicada',
      message: 'Tus clientes ya pueden descargarla desde Google Play.',
      linkUrl: null,
    })
  })

  it('targets a single restaurant', () => {
    const values = announcementFormSchema.parse({ ...validForm, audience: 'restaurant', restaurantId: 'rst-002' })
    expect(toAnnouncementRequest(values).audience).toEqual({ kind: 'restaurant', restaurantId: 'rst-002' })
  })
})

describe('searchAnnouncements', () => {
  const broadcast = announcement('broadcast', '2026-12-01T10:00:00.000Z', { title: 'Nuevo plan Plus' })
  const direct = announcement('direct', '2026-12-05T10:00:00.000Z', {
    audience: { kind: 'restaurant', restaurantId: 'rst-002', restaurantName: 'Pollería El Leñador' },
  })
  const list = [broadcast, direct]

  it('sorts by newest and filters by audience', () => {
    expect(searchAnnouncements(list, { query: '', audience: 'all' }).map((item) => item.id)).toEqual(['direct', 'broadcast'])
    expect(searchAnnouncements(list, { query: '', audience: 'broadcast' })).toEqual([broadcast])
    expect(searchAnnouncements(list, { query: '', audience: 'direct' })).toEqual([direct])
  })

  it('matches title or restaurant ignoring accents', () => {
    expect(searchAnnouncements(list, { query: 'lenador', audience: 'all' })).toEqual([direct])
    expect(searchAnnouncements(list, { query: 'PLUS', audience: 'all' })).toEqual([broadcast])
  })

  it('counts by audience', () => {
    expect(countAnnouncementsByAudience(list)).toEqual({ all: 2, broadcast: 1, direct: 1 })
  })
})

describe('withdrawAnnouncement', () => {
  const sent = announcement('sent', '2026-12-01T10:00:00.000Z')

  it('marks a manual notice as withdrawn without touching the original', () => {
    expect(withdrawAnnouncement(sent, '2026-12-07T15:00:00.000Z').withdrawnAt).toBe('2026-12-07T15:00:00.000Z')
    expect(sent.withdrawnAt).toBeNull()
  })

  it('does not withdraw automatic or already withdrawn notices', () => {
    const automatic = announcement('system', '2026-12-01T10:00:00.000Z', { origin: 'system' })
    const withdrawn = announcement('gone', '2026-12-01T10:00:00.000Z', { withdrawnAt: '2026-12-02T10:00:00.000Z' })
    expect(canWithdrawAnnouncement(sent)).toBe(true)
    expect(canWithdrawAnnouncement(automatic)).toBe(false)
    expect(canWithdrawAnnouncement(withdrawn)).toBe(false)
    expect(() => withdrawAnnouncement(automatic, '2026-12-07T15:00:00.000Z')).toThrow()
  })
})

describe('getReadShare', () => {
  it('is a fraction capped at one and zero without recipients', () => {
    expect(getReadShare({ readCount: 3, recipientCount: 12 })).toBe(0.25)
    expect(getReadShare({ readCount: 5, recipientCount: 4 })).toBe(1)
    expect(getReadShare({ readCount: 0, recipientCount: 0 })).toBe(0)
  })
})
