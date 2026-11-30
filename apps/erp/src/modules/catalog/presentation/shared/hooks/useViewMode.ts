'use client'

import { useCallback, useState } from 'react'
import { VIEW_MODE_COOKIE_MAX_AGE_SECONDS, type ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

function persistViewMode(cookieName: string, mode: ViewMode) {
  document.cookie = `${cookieName}=${mode}; path=/; max-age=${VIEW_MODE_COOKIE_MAX_AGE_SECONDS}; samesite=lax`
}

export function useViewMode(cookieName: string, initialViewMode: ViewMode) {
  const [viewMode, setViewModeState] = useState<ViewMode>(initialViewMode)
  const setViewMode = useCallback(
    (mode: ViewMode) => {
      setViewModeState(mode)
      persistViewMode(cookieName, mode)
    },
    [cookieName],
  )
  return [viewMode, setViewMode] as const
}
