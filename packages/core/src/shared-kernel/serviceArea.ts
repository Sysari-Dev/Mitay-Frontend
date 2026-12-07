import { z } from 'zod'
import type { GeoPoint } from './geo'

export type ServiceAreaRegion = {
  id: string
  name: string
}

export type ServiceAreaProvince = {
  id: string
  regionId: string
  name: string
}

export type ServiceAreaDistrict = {
  id: string
  provinceId: string
  name: string
  center: GeoPoint
}

export type ServiceArea = {
  regions: ServiceAreaRegion[]
  provinces: ServiceAreaProvince[]
  districts: ServiceAreaDistrict[]
}

export type ServiceAreaSelection = {
  regionId: string
  provinceId: string
  districtId: string
}

export const EMPTY_SERVICE_AREA_SELECTION: ServiceAreaSelection = { regionId: '', provinceId: '', districtId: '' }

export const serviceAreaSelectionSchema = z.object({
  regionId: z.string().min(1, 'Elige la región'),
  provinceId: z.string().min(1, 'Elige la provincia'),
  districtId: z.string().min(1, 'Elige el distrito'),
})

const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, 'es-PE')

export function getRegionOptions(area: ServiceArea): ServiceAreaRegion[] {
  return [...area.regions].sort(byName)
}

export function getProvinceOptions(area: ServiceArea, regionId: string): ServiceAreaProvince[] {
  return area.provinces.filter((province) => province.regionId === regionId).sort(byName)
}

export function getDistrictOptions(area: ServiceArea, provinceId: string): ServiceAreaDistrict[] {
  return area.districts.filter((district) => district.provinceId === provinceId).sort(byName)
}

function onlyOptionId(options: { id: string }[]): string {
  return options.length === 1 ? options[0]!.id : ''
}

export function selectProvince(area: ServiceArea, regionId: string, provinceId: string): ServiceAreaSelection {
  return { regionId, provinceId, districtId: onlyOptionId(getDistrictOptions(area, provinceId)) }
}

export function selectRegion(area: ServiceArea, regionId: string): ServiceAreaSelection {
  const provinceId = onlyOptionId(getProvinceOptions(area, regionId))
  return provinceId ? selectProvince(area, regionId, provinceId) : { regionId, provinceId: '', districtId: '' }
}

export function findServiceAreaSelection(area: ServiceArea, districtId: string): ServiceAreaSelection | null {
  const district = area.districts.find((item) => item.id === districtId)
  const province = district && area.provinces.find((item) => item.id === district.provinceId)
  const region = province && area.regions.find((item) => item.id === province.regionId)
  return district && province && region ? { regionId: region.id, provinceId: province.id, districtId: district.id } : null
}

export function getInitialServiceAreaSelection(area: ServiceArea, districtId?: string): ServiceAreaSelection {
  const saved = districtId ? findServiceAreaSelection(area, districtId) : null
  if (saved) return saved
  const regionId = onlyOptionId(area.regions)
  return regionId ? selectRegion(area, regionId) : EMPTY_SERVICE_AREA_SELECTION
}

export function isConsistentServiceAreaSelection(area: ServiceArea, selection: ServiceAreaSelection): boolean {
  const saved = findServiceAreaSelection(area, selection.districtId)
  return saved !== null && saved.provinceId === selection.provinceId && saved.regionId === selection.regionId
}
