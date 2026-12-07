import type { GeoDistrict, GeoZones } from '@mitay/core/administration'

function district(
  ubigeoCode: string,
  name: string,
  lat: number,
  lng: number,
  isActive = false,
  restaurantCount = 0,
): GeoDistrict {
  return {
    id: `dst-${ubigeoCode}`,
    provinceId: `prv-${ubigeoCode.slice(0, 4)}`,
    ubigeoCode,
    name,
    center: { lat, lng },
    isActive,
    restaurantCount,
  }
}

export const geoZonesFixture: GeoZones = {
  regions: [
    { id: 'reg-03', ubigeoCode: '03', name: 'Apurímac', isActive: true },
    { id: 'reg-05', ubigeoCode: '05', name: 'Ayacucho', isActive: false },
    { id: 'reg-08', ubigeoCode: '08', name: 'Cusco', isActive: false },
  ],
  provinces: [
    { id: 'prv-0301', regionId: 'reg-03', ubigeoCode: '0301', name: 'Abancay', isActive: true },
    { id: 'prv-0302', regionId: 'reg-03', ubigeoCode: '0302', name: 'Andahuaylas', isActive: false },
    { id: 'prv-0304', regionId: 'reg-03', ubigeoCode: '0304', name: 'Aymaraes', isActive: false },
    { id: 'prv-0801', regionId: 'reg-08', ubigeoCode: '0801', name: 'Cusco', isActive: false },
  ],
  districts: [
    district('030101', 'Abancay', -13.633921, -72.881409, true, 6),
    district('030102', 'Chacoche', -13.943611, -72.993333),
    district('030103', 'Circa', -13.877778, -72.875),
    district('030104', 'Curahuasi', -13.539722, -72.694444),
    district('030105', 'Huanipaca', -13.493056, -72.931944),
    district('030106', 'Lambrama', -13.871389, -72.769722),
    district('030107', 'Pichirhua', -13.857778, -73.072778),
    district('030108', 'San Pedro de Cachora', -13.513889, -72.811944),
    district('030109', 'Tamburco', -13.620278, -72.874444, true, 1),
    district('030201', 'Andahuaylas', -13.656483, -73.383789, true),
    district('030213', 'San Jerónimo', -13.651111, -73.364444),
    district('030219', 'Talavera', -13.653333, -73.429444),
    district('030401', 'Chalhuanca', -14.295278, -73.244444),
    district('080101', 'Cusco', -13.516667, -71.978611),
    district('080108', 'Wanchaq', -13.528889, -71.963333),
  ],
}

export const initiallyExpandedZoneIds = ['reg-03', 'prv-0301']

export const fallbackZoneCenter = { lat: -13.633921, lng: -72.881409 }
