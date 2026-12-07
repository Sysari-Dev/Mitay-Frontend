import { getDistrictOptions, type ServiceArea } from '@mitay/core/shared-kernel'

export const serviceAreaFixture: ServiceArea = {
  regions: [
    { id: 'region-03', name: 'Apurímac' },
    { id: 'region-08', name: 'Cusco' },
  ],
  provinces: [
    { id: 'province-0301', regionId: 'region-03', name: 'Abancay' },
    { id: 'province-0302', regionId: 'region-03', name: 'Andahuaylas' },
    { id: 'province-0801', regionId: 'region-08', name: 'Cusco' },
  ],
  districts: [
    { id: 'district-030101', provinceId: 'province-0301', name: 'Abancay', center: { lat: -13.6339, lng: -72.8814 } },
    { id: 'district-030102', provinceId: 'province-0301', name: 'Chacoche', center: { lat: -13.9436, lng: -72.9897 } },
    { id: 'district-030103', provinceId: 'province-0301', name: 'Circa', center: { lat: -13.8786, lng: -72.8742 } },
    { id: 'district-030104', provinceId: 'province-0301', name: 'Curahuasi', center: { lat: -13.5408, lng: -72.6928 } },
    { id: 'district-030105', provinceId: 'province-0301', name: 'Huanipaca', center: { lat: -13.4931, lng: -72.9378 } },
    { id: 'district-030106', provinceId: 'province-0301', name: 'Lambrama', center: { lat: -13.8708, lng: -72.7764 } },
    { id: 'district-030107', provinceId: 'province-0301', name: 'Pichirhua', center: { lat: -13.8597, lng: -73.0711 } },
    { id: 'district-030108', provinceId: 'province-0301', name: 'San Pedro de Cachora', center: { lat: -13.5153, lng: -72.8142 } },
    { id: 'district-030109', provinceId: 'province-0301', name: 'Tamburco', center: { lat: -13.6203, lng: -72.8728 } },
    { id: 'district-030201', provinceId: 'province-0302', name: 'Andahuaylas', center: { lat: -13.6556, lng: -73.3872 } },
    { id: 'district-030213', provinceId: 'province-0302', name: 'San Jerónimo', center: { lat: -13.6503, lng: -73.3644 } },
    { id: 'district-030218', provinceId: 'province-0302', name: 'Talavera', center: { lat: -13.6531, lng: -73.4286 } },
    { id: 'district-080101', provinceId: 'province-0801', name: 'Cusco', center: { lat: -13.5167, lng: -71.9781 } },
    { id: 'district-080105', provinceId: 'province-0801', name: 'San Sebastián', center: { lat: -13.5317, lng: -71.9361 } },
    { id: 'district-080108', provinceId: 'province-0801', name: 'Wanchaq', center: { lat: -13.5283, lng: -71.9614 } },
  ],
}

export const abancayDistrictsFixture = getDistrictOptions(serviceAreaFixture, 'province-0301')
