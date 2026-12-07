'use client'

import { useMemo, useState } from 'react'
import {
  countAnnouncementsByAudience,
  searchAnnouncements,
  type Announcement,
  type AnnouncementAudienceFilter,
} from '@mitay/core/notifications'

export function useAnnouncementList(announcements: Announcement[]) {
  const [query, setQuery] = useState('')
  const [audienceFilter, setAudienceFilter] = useState<AnnouncementAudienceFilter>('all')
  const visibleAnnouncements = useMemo(
    () => searchAnnouncements(announcements, { query, audience: audienceFilter }),
    [announcements, query, audienceFilter],
  )
  const counts = useMemo(() => countAnnouncementsByAudience(announcements), [announcements])

  function clearFilters() {
    setQuery('')
    setAudienceFilter('all')
  }

  return {
    totalCount: announcements.length,
    announcements: visibleAnnouncements,
    counts,
    query,
    setQuery,
    audienceFilter,
    setAudienceFilter,
    clearFilters,
  }
}

export type AnnouncementListController = ReturnType<typeof useAnnouncementList>
