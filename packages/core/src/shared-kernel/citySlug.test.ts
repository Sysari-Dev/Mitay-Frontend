import { describe, expect, it } from 'vitest'
import { CITY_SLUG_MAX_LENGTH, citySlugSchema, toCitySlug } from './citySlug'

describe('toCitySlug', () => {
  it('lowercases a simple name', () => {
    expect(toCitySlug('Abancay')).toBe('abancay')
  })

  it('removes accents and the ñ tilde', () => {
    expect(toCitySlug('Andahuaylas Ñuñoa Jerónimo')).toBe('andahuaylas-nunoa-jeronimo')
  })

  it('joins words with a single hyphen and trims symbols', () => {
    expect(toCitySlug('  San   Jerónimo (Cusco)! ')).toBe('san-jeronimo-cusco')
  })

  it('limits the length without a trailing hyphen', () => {
    const slug = toCitySlug(`${'a'.repeat(CITY_SLUG_MAX_LENGTH - 1)} bb`)
    expect(slug.length).toBeLessThanOrEqual(CITY_SLUG_MAX_LENGTH)
    expect(slug.endsWith('-')).toBe(false)
  })
})

describe('citySlugSchema', () => {
  it('accepts a generated slug', () => {
    expect(citySlugSchema.safeParse(toCitySlug('Puerto Maldonado')).success).toBe(true)
  })

  it('rejects uppercase, accents and spaces', () => {
    expect(citySlugSchema.safeParse('Abancay').success).toBe(false)
    expect(citySlugSchema.safeParse('jerónimo').success).toBe(false)
    expect(citySlugSchema.safeParse('san jeronimo').success).toBe(false)
  })

  it('rejects leading, trailing or double hyphens', () => {
    expect(citySlugSchema.safeParse('-abancay').success).toBe(false)
    expect(citySlugSchema.safeParse('abancay-').success).toBe(false)
    expect(citySlugSchema.safeParse('san--jeronimo').success).toBe(false)
  })
})
