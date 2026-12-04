'use client'

import { useState } from 'react'
import {
  APP_PROMO_COOKIE_MAX_AGE_SECONDS,
  APP_PROMO_DISMISSED_COOKIE,
} from '@/modules/analytics/presentation/dashboard/appPromo'

export function useAppPromo(isInitiallyDismissed: boolean) {
  const [isDismissed, setIsDismissed] = useState(isInitiallyDismissed)

  function dismissAppPromo() {
    setIsDismissed(true)
    document.cookie = `${APP_PROMO_DISMISSED_COOKIE}=1; path=/; max-age=${APP_PROMO_COOKIE_MAX_AGE_SECONDS}; samesite=lax`
  }

  return { isAppPromoVisible: !isDismissed, dismissAppPromo }
}
