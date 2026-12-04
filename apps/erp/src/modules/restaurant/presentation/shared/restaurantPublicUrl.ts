import { getPublicRestaurantPath } from '@mitay/core/restaurant'
import type { RestaurantProfile } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'
import { WEB_URL } from '@/shared/config/webUrl'

export function getRestaurantPublicUrl(profile: Pick<RestaurantProfile, 'citySlug' | 'slug'>): string {
  return `${WEB_URL}${getPublicRestaurantPath(profile.citySlug, profile.slug)}`
}
