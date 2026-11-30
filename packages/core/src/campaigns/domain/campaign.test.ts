import { describe, expect, it } from 'vitest'
import {
  countCampaignsByStatus,
  createCampaignFormSchema,
  endCampaignNow,
  filterCampaignsByStatus,
  getCampaignDatePresets,
  getCampaignStatus,
  getCampaignTiming,
  isCampaignVisibleToPublic,
  sortCampaigns,
  type Campaign,
} from './campaign'

const today = '2026-11-30'

function campaign(id: string, startsOn: string, endsOn: string): Campaign {
  return { id, title: `Campaña ${id}`, description: null, bannerUrl: null, squareImageUrl: null, startsOn, endsOn }
}

const scheduled = campaign('scheduled', '2026-12-05', '2026-12-10')
const activeEndingLater = campaign('active-late', '2026-11-20', '2026-12-31')
const activeEndingSoon = campaign('active-soon', '2026-11-30', '2026-11-30')
const expiredRecently = campaign('expired-recent', '2026-11-01', '2026-11-29')
const expiredLongAgo = campaign('expired-old', '2026-10-01', '2026-10-31')

describe('getCampaignStatus', () => {
  it('is scheduled before the start date', () => {
    expect(getCampaignStatus(scheduled, today)).toBe('scheduled')
  })

  it('is active on the first and the last day, both inclusive', () => {
    expect(getCampaignStatus(campaign('x', today, '2026-12-02'), today)).toBe('active')
    expect(getCampaignStatus(activeEndingSoon, today)).toBe('active')
  })

  it('is expired the day after the end date and hidden from the public', () => {
    expect(getCampaignStatus(expiredRecently, today)).toBe('expired')
    expect(isCampaignVisibleToPublic(expiredRecently, today)).toBe(false)
    expect(isCampaignVisibleToPublic(activeEndingSoon, today)).toBe(true)
  })
})

describe('getCampaignTiming', () => {
  it('counts the days left including today', () => {
    expect(getCampaignTiming(activeEndingSoon, today)).toEqual({ status: 'active', daysLeft: 1, durationDays: 1 })
  })

  it('counts the days until a scheduled campaign starts', () => {
    expect(getCampaignTiming(scheduled, today)).toEqual({ status: 'scheduled', daysUntilStart: 5, durationDays: 6 })
  })

  it('counts the days since a campaign ended', () => {
    expect(getCampaignTiming(expiredLongAgo, today)).toMatchObject({ status: 'expired', daysSinceEnd: 30 })
  })
})

describe('sortCampaigns, filterCampaignsByStatus and countCampaignsByStatus', () => {
  const campaigns = [expiredLongAgo, scheduled, activeEndingLater, expiredRecently, activeEndingSoon]

  it('shows active first (ending soonest), then scheduled, then the most recently expired', () => {
    expect(sortCampaigns(campaigns, today).map((item) => item.id)).toEqual([
      'active-soon',
      'active-late',
      'scheduled',
      'expired-recent',
      'expired-old',
    ])
  })

  it('filters and counts by status', () => {
    expect(filterCampaignsByStatus(campaigns, 'expired', today).map((item) => item.id)).toEqual([
      'expired-old',
      'expired-recent',
    ])
    expect(countCampaignsByStatus(campaigns, today)).toEqual({ all: 5, active: 2, scheduled: 1, expired: 2 })
  })
})

describe('endCampaignNow', () => {
  it('ends the campaign yesterday so it disappears today', () => {
    const ended = endCampaignNow(activeEndingLater, today)
    expect(ended.endsOn).toBe('2026-11-29')
    expect(getCampaignStatus(ended, today)).toBe('expired')
  })

  it('keeps the start date valid when the campaign started today', () => {
    expect(endCampaignNow(activeEndingSoon, today)).toMatchObject({ startsOn: '2026-11-29', endsOn: '2026-11-29' })
  })
})

describe('getCampaignDatePresets', () => {
  it('suggests ranges starting today and the next weekend', () => {
    const presets = Object.fromEntries(getCampaignDatePresets(today).map((preset) => [preset.id, preset]))
    expect(presets.today).toMatchObject({ startsOn: today, endsOn: today })
    expect(presets.weekend).toMatchObject({ startsOn: '2026-12-05', endsOn: '2026-12-06' })
    expect(presets.week).toMatchObject({ endsOn: '2026-12-06' })
    expect(presets.month).toMatchObject({ endsOn: '2026-12-29' })
  })

  it('uses the current weekend on Saturday and only today on Sunday', () => {
    const saturday = Object.fromEntries(getCampaignDatePresets('2026-12-05').map((preset) => [preset.id, preset]))
    const sunday = Object.fromEntries(getCampaignDatePresets('2026-12-06').map((preset) => [preset.id, preset]))
    expect(saturday.weekend).toMatchObject({ startsOn: '2026-12-05', endsOn: '2026-12-06' })
    expect(sunday.weekend).toMatchObject({ startsOn: '2026-12-06', endsOn: '2026-12-06' })
  })
})

describe('createCampaignFormSchema', () => {
  const schema = createCampaignFormSchema(today)
  const valid: { title: string; description: string; bannerUrl: string | null; squareImageUrl: string | null; startsOn: string; endsOn: string } = {
    title: 'Noche de picarones',
    description: '2x1 todos los viernes',
    bannerUrl: 'blob:banner',
    squareImageUrl: null,
    startsOn: '2026-12-01',
    endsOn: '2026-12-07',
  }

  function errorFor(values: Partial<typeof valid>, field: string) {
    const result = schema.safeParse({ ...valid, ...values })
    return result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === field)?.message
  }

  it('accepts a valid campaign', () => {
    expect(schema.safeParse(valid).success).toBe(true)
  })

  it('requires a title and a banner, but not the square image', () => {
    expect(errorFor({ title: '  ' }, 'title')).toBe('Escribe el título del evento')
    expect(errorFor({ bannerUrl: null }, 'bannerUrl')).toBe('Sube el banner del evento')
  })

  it('rejects an end date before the start or in the past', () => {
    expect(errorFor({ endsOn: '2026-11-30', startsOn: '2026-12-01' }, 'endsOn')).toBe(
      'Debe ser igual o posterior a la fecha de inicio',
    )
    expect(errorFor({ startsOn: '2026-11-01', endsOn: '2026-11-29' }, 'endsOn')).toBe(
      'Esta fecha ya pasó; elige hoy o una fecha futura',
    )
  })

  it('allows editing an active campaign whose start date already passed', () => {
    expect(schema.safeParse({ ...valid, startsOn: '2026-11-01', endsOn: today }).success).toBe(true)
  })

  it('limits the duration to 90 days', () => {
    expect(errorFor({ startsOn: today, endsOn: '2027-02-28' }, 'endsOn')).toBe('Un evento dura como máximo 90 días')
  })
})
