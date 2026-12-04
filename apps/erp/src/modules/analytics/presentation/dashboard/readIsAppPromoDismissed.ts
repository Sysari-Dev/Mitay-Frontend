import { cookies } from 'next/headers'
import { APP_PROMO_DISMISSED_COOKIE } from '@/modules/analytics/presentation/dashboard/appPromo'

export async function readIsAppPromoDismissed(): Promise<boolean> {
  const cookieStore = await cookies()
  return cookieStore.get(APP_PROMO_DISMISSED_COOKIE)?.value === '1'
}
