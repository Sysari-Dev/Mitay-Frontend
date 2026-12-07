import { describe, expect, it } from 'vitest'
import {
  addDistrict,
  addProvince,
  addRegion,
  buildZoneTree,
  countAvailableDistricts,
  createDistrictFormSchema,
  createZoneFormSchema,
  filterZoneTree,
  getTakenUbigeoCodes,
  isDistrictAvailable,
  moveDistrictCenter,
  needsZoneDeactivationConfirmation,
  setZoneActive,
  toServiceArea,
  type GeoDistrict,
  type GeoZones,
} from './geoZones'

function district(id: string, provinceId: string, ubigeoCode: string, name: string, isActive: boolean, restaurantCount = 0): GeoDistrict {
  return { id, provinceId, ubigeoCode, name, center: { lat: -13.63, lng: -72.88 }, isActive, restaurantCount }
}

const zones: GeoZones = {
  regions: [
    { id: 'apurimac', ubigeoCode: '03', name: 'Apurímac', isActive: true },
    { id: 'cusco', ubigeoCode: '08', name: 'Cusco', isActive: false },
  ],
  provinces: [
    { id: 'abancay', regionId: 'apurimac', ubigeoCode: '0301', name: 'Abancay', isActive: true },
    { id: 'andahuaylas', regionId: 'apurimac', ubigeoCode: '0302', name: 'Andahuaylas', isActive: false },
    { id: 'cusco-province', regionId: 'cusco', ubigeoCode: '0801', name: 'Cusco', isActive: true },
  ],
  districts: [
    district('tamburco', 'abancay', '030109', 'Tamburco', true, 1),
    district('abancay-district', 'abancay', '030101', 'Abancay', true, 6),
    district('curahuasi', 'abancay', '030104', 'Curahuasi', false),
    district('talavera', 'andahuaylas', '030218', 'Talavera', true),
    district('wanchaq', 'cusco-province', '080108', 'Wanchaq', true),
  ],
}

describe('buildZoneTree', () => {
  it('nests provinces and districts sorted by name with counts', () => {
    const [apurimac] = buildZoneTree(zones)
    expect(apurimac?.region.name).toBe('Apurímac')
    expect(apurimac?.provinces.map((node) => node.province.name)).toEqual(['Abancay', 'Andahuaylas'])
    expect(apurimac?.provinces[0]?.districts.map((item) => item.name)).toEqual(['Abancay', 'Curahuasi', 'Tamburco'])
    expect(apurimac?.provinces[0]?.activeDistrictCount).toBe(2)
    expect(apurimac?.restaurantCount).toBe(7)
    expect(apurimac?.activeProvinceCount).toBe(1)
  })
})

describe('isDistrictAvailable', () => {
  it('needs the district, its province and its region active', () => {
    expect(isDistrictAvailable(zones, zones.districts[0]!)).toBe(true)
    expect(isDistrictAvailable(zones, zones.districts[3]!)).toBe(false)
    expect(isDistrictAvailable(zones, zones.districts[4]!)).toBe(false)
  })

  it('counts only available districts', () => {
    expect(countAvailableDistricts(zones)).toBe(2)
  })
})

describe('toServiceArea', () => {
  it('keeps only available districts and their ancestors', () => {
    const area = toServiceArea(zones)
    expect(area.regions).toEqual([{ id: 'apurimac', name: 'Apurímac' }])
    expect(area.provinces).toEqual([{ id: 'abancay', regionId: 'apurimac', name: 'Abancay' }])
    expect(area.districts.map((item) => item.id)).toEqual(['tamburco', 'abancay-district'])
  })
})

describe('filterZoneTree', () => {
  const tree = buildZoneTree(zones)

  it('keeps only active zones when asked', () => {
    const result = filterZoneTree(tree, { query: '', onlyActive: true })
    expect(result.map((node) => node.region.name)).toEqual(['Apurímac'])
    expect(result[0]?.provinces.map((node) => node.province.name)).toEqual(['Abancay'])
    expect(result[0]?.provinces[0]?.districts.map((item) => item.name)).toEqual(['Abancay', 'Tamburco'])
  })

  it('finds a district by name ignoring accents and keeps its parents', () => {
    const result = filterZoneTree(tree, { query: 'TAMBURCO', onlyActive: false })
    expect(result).toHaveLength(1)
    expect(result[0]?.provinces).toHaveLength(1)
    expect(result[0]?.provinces[0]?.districts.map((item) => item.id)).toEqual(['tamburco'])
  })

  it('finds by UBIGEO prefix', () => {
    const result = filterZoneTree(tree, { query: '0302', onlyActive: false })
    expect(result[0]?.provinces.map((node) => node.province.id)).toEqual(['andahuaylas'])
  })

  it('shows every child when a parent matches', () => {
    const result = filterZoneTree(tree, { query: 'apurimac', onlyActive: false })
    expect(result[0]?.provinces).toHaveLength(2)
    expect(result[0]?.provinces[0]?.districts).toHaveLength(3)
  })

  it('returns nothing when no zone matches', () => {
    expect(filterZoneTree(tree, { query: 'lima', onlyActive: false })).toEqual([])
  })
})

describe('needsZoneDeactivationConfirmation', () => {
  it('asks only when turning off a zone with restaurants', () => {
    expect(needsZoneDeactivationConfirmation({ isActive: true, restaurantCount: 3 }, false)).toBe(true)
    expect(needsZoneDeactivationConfirmation({ isActive: true, restaurantCount: 0 }, false)).toBe(false)
    expect(needsZoneDeactivationConfirmation({ isActive: false, restaurantCount: 3 }, true)).toBe(false)
  })
})

describe('createZoneFormSchema', () => {
  const taken = getTakenUbigeoCodes(zones, 'province')

  it('accepts a province code that starts with its region code', () => {
    expect(createZoneFormSchema('province', '03', taken).safeParse({ name: 'Aymaraes', ubigeoCode: '0304' }).success).toBe(true)
  })

  it('rejects a code from another region', () => {
    const result = createZoneFormSchema('province', '03', taken).safeParse({ name: 'Aymaraes', ubigeoCode: '0804' })
    expect(result.error?.issues[0]?.message).toBe('Debe empezar con 03')
  })

  it('rejects a code with the wrong length or letters', () => {
    expect(createZoneFormSchema('region', null, []).safeParse({ name: 'Lima', ubigeoCode: '150' }).success).toBe(false)
    expect(createZoneFormSchema('region', null, []).safeParse({ name: 'Lima', ubigeoCode: '1a' }).success).toBe(false)
  })

  it('rejects a code already registered', () => {
    const result = createZoneFormSchema('province', '03', taken).safeParse({ name: 'Abancay', ubigeoCode: '0301' })
    expect(result.error?.issues[0]?.message).toBe('Ese código ya está registrado')
  })

  it('requires a valid center for a district', () => {
    const schema = createDistrictFormSchema('0301', [])
    expect(schema.safeParse({ name: 'Lambrama', ubigeoCode: '030106', latitude: -13.87, longitude: -72.77 }).success).toBe(true)
    expect(schema.safeParse({ name: 'Lambrama', ubigeoCode: '030106', latitude: 120, longitude: -72.77 }).success).toBe(false)
  })
})

describe('zone updates', () => {
  it('toggles one zone without touching its children', () => {
    const updated = setZoneActive(zones, 'province', 'abancay', false)
    expect(updated.provinces.find((item) => item.id === 'abancay')?.isActive).toBe(false)
    expect(updated.districts.find((item) => item.id === 'tamburco')?.isActive).toBe(true)
    expect(isDistrictAvailable(updated, updated.districts[0]!)).toBe(false)
  })

  it('adds new zones inactive', () => {
    const withRegion = addRegion(zones, 'lima', { name: 'Lima', ubigeoCode: '15' })
    const withProvince = addProvince(withRegion, 'lima-province', 'lima', { name: 'Lima', ubigeoCode: '1501' })
    const withDistrict = addDistrict(withProvince, 'miraflores', 'lima-province', {
      name: 'Miraflores',
      ubigeoCode: '150122',
      latitude: -12.12,
      longitude: -77.03,
    })
    expect(withDistrict.regions.at(-1)).toMatchObject({ id: 'lima', isActive: false })
    expect(withDistrict.provinces.at(-1)).toMatchObject({ regionId: 'lima', isActive: false })
    expect(withDistrict.districts.at(-1)).toMatchObject({ center: { lat: -12.12, lng: -77.03 }, restaurantCount: 0, isActive: false })
  })

  it('moves a district center', () => {
    const updated = moveDistrictCenter(zones, 'tamburco', { lat: -13.62, lng: -72.87 })
    expect(updated.districts.find((item) => item.id === 'tamburco')?.center).toEqual({ lat: -13.62, lng: -72.87 })
  })
})
