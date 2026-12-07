import { describe, expect, it } from 'vitest'
import {
  EMPTY_SERVICE_AREA_SELECTION,
  findServiceAreaSelection,
  getDistrictOptions,
  getInitialServiceAreaSelection,
  getProvinceOptions,
  getRegionOptions,
  isConsistentServiceAreaSelection,
  selectProvince,
  selectRegion,
  serviceAreaSelectionSchema,
  type ServiceArea,
} from './serviceArea'

const center = { lat: -13.63, lng: -72.88 }

const area: ServiceArea = {
  regions: [
    { id: 'cusco', name: 'Cusco' },
    { id: 'apurimac', name: 'Apurímac' },
  ],
  provinces: [
    { id: 'andahuaylas', regionId: 'apurimac', name: 'Andahuaylas' },
    { id: 'abancay', regionId: 'apurimac', name: 'Abancay' },
    { id: 'cusco-province', regionId: 'cusco', name: 'Cusco' },
  ],
  districts: [
    { id: 'tamburco', provinceId: 'abancay', name: 'Tamburco', center },
    { id: 'abancay-district', provinceId: 'abancay', name: 'Abancay', center },
    { id: 'talavera', provinceId: 'andahuaylas', name: 'Talavera', center },
    { id: 'wanchaq', provinceId: 'cusco-province', name: 'Wanchaq', center },
  ],
}

const singleRegionArea: ServiceArea = {
  regions: [{ id: 'apurimac', name: 'Apurímac' }],
  provinces: [{ id: 'abancay', regionId: 'apurimac', name: 'Abancay' }],
  districts: area.districts.filter((district) => district.provinceId === 'abancay'),
}

describe('options', () => {
  it('sorts regions by name', () => {
    expect(getRegionOptions(area).map((item) => item.id)).toEqual(['apurimac', 'cusco'])
  })

  it('lists only the provinces of the chosen region', () => {
    expect(getProvinceOptions(area, 'apurimac').map((item) => item.id)).toEqual(['abancay', 'andahuaylas'])
    expect(getProvinceOptions(area, '')).toEqual([])
  })

  it('lists only the districts of the chosen province', () => {
    expect(getDistrictOptions(area, 'abancay').map((item) => item.id)).toEqual(['abancay-district', 'tamburco'])
    expect(getDistrictOptions(area, '')).toEqual([])
  })
})

describe('cascade', () => {
  it('clears province and district when the region changes', () => {
    expect(selectRegion(area, 'apurimac')).toEqual({ regionId: 'apurimac', provinceId: '', districtId: '' })
  })

  it('auto selects a single province and a single district', () => {
    expect(selectRegion(area, 'cusco')).toEqual({ regionId: 'cusco', provinceId: 'cusco-province', districtId: 'wanchaq' })
  })

  it('clears the district when the province changes', () => {
    expect(selectProvince(area, 'apurimac', 'abancay')).toEqual({ regionId: 'apurimac', provinceId: 'abancay', districtId: '' })
  })
})

describe('initial selection', () => {
  it('restores the full path of a saved district', () => {
    expect(getInitialServiceAreaSelection(area, 'talavera')).toEqual({
      regionId: 'apurimac',
      provinceId: 'andahuaylas',
      districtId: 'talavera',
    })
  })

  it('pre-selects the only region and province', () => {
    expect(getInitialServiceAreaSelection(singleRegionArea)).toEqual({ regionId: 'apurimac', provinceId: 'abancay', districtId: '' })
  })

  it('starts empty when there are several regions', () => {
    expect(getInitialServiceAreaSelection(area)).toEqual(EMPTY_SERVICE_AREA_SELECTION)
  })

  it('ignores a district that is no longer available', () => {
    expect(findServiceAreaSelection(area, 'closed-district')).toBeNull()
    expect(getInitialServiceAreaSelection(singleRegionArea, 'closed-district').districtId).toBe('')
  })
})

describe('validation', () => {
  it('asks for each level in order', () => {
    const result = serviceAreaSelectionSchema.safeParse(EMPTY_SERVICE_AREA_SELECTION)
    expect(result.error?.issues.map((issue) => issue.message)).toEqual(['Elige la región', 'Elige la provincia', 'Elige el distrito'])
  })

  it('detects a district that does not belong to the chosen province', () => {
    expect(isConsistentServiceAreaSelection(area, { regionId: 'apurimac', provinceId: 'abancay', districtId: 'tamburco' })).toBe(true)
    expect(isConsistentServiceAreaSelection(area, { regionId: 'apurimac', provinceId: 'andahuaylas', districtId: 'tamburco' })).toBe(false)
  })
})
