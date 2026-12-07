import { z } from 'zod'
import type { GeoPoint } from '../../shared-kernel/geo'
import type { ServiceArea } from '../../shared-kernel/serviceArea'
import { latitudeSchema, longitudeSchema, requiredTextSchema } from '../../shared-kernel/validation'

export type ZoneLevel = 'region' | 'province' | 'district'

export type GeoRegion = {
  id: string
  ubigeoCode: string
  name: string
  isActive: boolean
}

export type GeoProvince = {
  id: string
  regionId: string
  ubigeoCode: string
  name: string
  isActive: boolean
}

export type GeoDistrict = {
  id: string
  provinceId: string
  ubigeoCode: string
  name: string
  center: GeoPoint
  isActive: boolean
  restaurantCount: number
}

export type GeoZones = {
  regions: GeoRegion[]
  provinces: GeoProvince[]
  districts: GeoDistrict[]
}

export type ProvinceNode = {
  province: GeoProvince
  districts: GeoDistrict[]
  activeDistrictCount: number
  restaurantCount: number
}

export type RegionNode = {
  region: GeoRegion
  provinces: ProvinceNode[]
  activeProvinceCount: number
  restaurantCount: number
}

export type ZoneTreeFilter = {
  query: string
  onlyActive: boolean
}

export const UBIGEO_CODE_LENGTH: Record<ZoneLevel, number> = { region: 2, province: 4, district: 6 }

export const ZONE_NAME_MAX_LENGTH = 100

const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, 'es-PE')

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

export function buildZoneTree(zones: GeoZones): RegionNode[] {
  return [...zones.regions].sort(byName).map((region) => {
    const provinces = zones.provinces
      .filter((province) => province.regionId === region.id)
      .sort(byName)
      .map((province) => {
        const districts = zones.districts.filter((district) => district.provinceId === province.id).sort(byName)
        return {
          province,
          districts,
          activeDistrictCount: districts.filter((district) => district.isActive).length,
          restaurantCount: sum(districts.map((district) => district.restaurantCount)),
        }
      })
    return {
      region,
      provinces,
      activeProvinceCount: provinces.filter((node) => node.province.isActive).length,
      restaurantCount: sum(provinces.map((node) => node.restaurantCount)),
    }
  })
}

export function isDistrictAvailable(zones: GeoZones, district: GeoDistrict): boolean {
  const province = zones.provinces.find((item) => item.id === district.provinceId)
  const region = province && zones.regions.find((item) => item.id === province.regionId)
  return district.isActive && Boolean(province?.isActive) && Boolean(region?.isActive)
}

export function countAvailableDistricts(zones: GeoZones): number {
  return zones.districts.filter((district) => isDistrictAvailable(zones, district)).length
}

export function toServiceArea(zones: GeoZones): ServiceArea {
  const districts = zones.districts.filter((district) => isDistrictAvailable(zones, district))
  const provinceIds = new Set(districts.map((district) => district.provinceId))
  const provinces = zones.provinces.filter((province) => provinceIds.has(province.id))
  const regionIds = new Set(provinces.map((province) => province.regionId))
  return {
    regions: zones.regions.filter((region) => regionIds.has(region.id)).map(({ id, name }) => ({ id, name })),
    provinces: provinces.map(({ id, regionId, name }) => ({ id, regionId, name })),
    districts: districts.map(({ id, provinceId, name, center }) => ({ id, provinceId, name, center })),
  }
}

function normalizeForSearch(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-PE').trim()
}

function matches(zone: { name: string; ubigeoCode: string }, query: string): boolean {
  return normalizeForSearch(zone.name).includes(query) || zone.ubigeoCode.startsWith(query)
}

function filterProvince(node: ProvinceNode, query: string, onlyActive: boolean, parentMatches: boolean): ProvinceNode | null {
  if (onlyActive && !node.province.isActive) return null
  const candidates = onlyActive ? node.districts.filter((district) => district.isActive) : node.districts
  const selfMatches = parentMatches || !query || matches(node.province, query)
  const districts = selfMatches ? candidates : candidates.filter((district) => matches(district, query))
  if (!selfMatches && districts.length === 0) return null
  return { ...node, districts }
}

export function filterZoneTree(tree: RegionNode[], filter: ZoneTreeFilter): RegionNode[] {
  const query = normalizeForSearch(filter.query)
  return tree.flatMap((node) => {
    if (filter.onlyActive && !node.region.isActive) return []
    const regionMatches = !query || matches(node.region, query)
    const provinces = node.provinces
      .map((provinceNode) => filterProvince(provinceNode, query, filter.onlyActive, regionMatches))
      .filter((provinceNode): provinceNode is ProvinceNode => provinceNode !== null)
    if (!regionMatches && provinces.length === 0) return []
    return [{ ...node, provinces }]
  })
}

export function needsZoneDeactivationConfirmation(zone: { isActive: boolean; restaurantCount: number }, nextIsActive: boolean): boolean {
  return zone.isActive && !nextIsActive && zone.restaurantCount > 0
}

export function getTakenUbigeoCodes(zones: GeoZones, level: ZoneLevel): string[] {
  const collections: Record<ZoneLevel, { ubigeoCode: string }[]> = {
    region: zones.regions,
    province: zones.provinces,
    district: zones.districts,
  }
  return collections[level].map((zone) => zone.ubigeoCode)
}

export function createZoneFormSchema(level: ZoneLevel, parentCode: string | null, takenCodes: readonly string[]) {
  const length = UBIGEO_CODE_LENGTH[level]
  return z.object({
    name: requiredTextSchema({ requiredMessage: 'Escribe el nombre', min: 2, max: ZONE_NAME_MAX_LENGTH }),
    ubigeoCode: z
      .string()
      .trim()
      .min(1, 'Escribe el código UBIGEO')
      .regex(/^\d+$/, 'El código solo lleva números')
      .length(length, `El código tiene ${length} dígitos`)
      .refine((code) => !parentCode || code.startsWith(parentCode), `Debe empezar con ${parentCode ?? ''}`)
      .refine((code) => !takenCodes.includes(code), 'Ese código ya está registrado'),
  })
}

export type ZoneFormValues = z.infer<ReturnType<typeof createZoneFormSchema>>

export const districtCenterSchema = z.object({ latitude: latitudeSchema, longitude: longitudeSchema })

export type DistrictCenterFormValues = z.infer<typeof districtCenterSchema>

export function createDistrictFormSchema(parentCode: string, takenCodes: readonly string[]) {
  return createZoneFormSchema('district', parentCode, takenCodes).extend(districtCenterSchema.shape)
}

export type DistrictFormValues = z.infer<ReturnType<typeof createDistrictFormSchema>>

export function setZoneActive(zones: GeoZones, level: ZoneLevel, id: string, isActive: boolean): GeoZones {
  const toggle = <T extends { id: string; isActive: boolean }>(items: T[]) =>
    items.map((item) => (item.id === id ? { ...item, isActive } : item))
  if (level === 'region') return { ...zones, regions: toggle(zones.regions) }
  if (level === 'province') return { ...zones, provinces: toggle(zones.provinces) }
  return { ...zones, districts: toggle(zones.districts) }
}

export function addRegion(zones: GeoZones, id: string, values: ZoneFormValues): GeoZones {
  const region: GeoRegion = { id, ubigeoCode: values.ubigeoCode, name: values.name, isActive: false }
  return { ...zones, regions: [...zones.regions, region] }
}

export function addProvince(zones: GeoZones, id: string, regionId: string, values: ZoneFormValues): GeoZones {
  const province: GeoProvince = { id, regionId, ubigeoCode: values.ubigeoCode, name: values.name, isActive: false }
  return { ...zones, provinces: [...zones.provinces, province] }
}

export function addDistrict(zones: GeoZones, id: string, provinceId: string, values: DistrictFormValues): GeoZones {
  const district: GeoDistrict = {
    id,
    provinceId,
    ubigeoCode: values.ubigeoCode,
    name: values.name,
    center: { lat: values.latitude, lng: values.longitude },
    isActive: false,
    restaurantCount: 0,
  }
  return { ...zones, districts: [...zones.districts, district] }
}

export function moveDistrictCenter(zones: GeoZones, districtId: string, center: GeoPoint): GeoZones {
  return {
    ...zones,
    districts: zones.districts.map((district) => (district.id === districtId ? { ...district, center } : district)),
  }
}
