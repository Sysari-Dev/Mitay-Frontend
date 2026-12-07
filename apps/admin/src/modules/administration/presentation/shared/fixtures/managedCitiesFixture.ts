import type { ManagedCity } from '@mitay/core/administration'
import type { GeoPoint } from '@mitay/core/shared-kernel'

export const defaultCityCenter: GeoPoint = { lat: -13.633921, lng: -72.881409 }

export const managedCitiesFixture: ManagedCity[] = [
  {
    id: 'cty-abancay',
    name: 'Abancay',
    slug: 'abancay',
    center: defaultCityCenter,
    isActive: true,
    restaurantCount: 7,
  },
  {
    id: 'cty-andahuaylas',
    name: 'Andahuaylas',
    slug: 'andahuaylas',
    center: { lat: -13.656483, lng: -73.383789 },
    isActive: false,
    restaurantCount: 0,
  },
]
