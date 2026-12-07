'use client'

import { useMemo, useState } from 'react'
import {
  countAnnouncementsByAudience,
  searchAnnouncements,
  withdrawAnnouncement,
  type Announcement,
  type AnnouncementAudienceFilter,
} from '@mitay/core/notifications'

export function useAnnouncementList(initialAnnouncements: Announcement[]) {
  const [announcements, setAnnouncements] = useState(initialAnnouncements)
  const [query, setQuery] = useState('')
  const [audienceFilter, setAudienceFilter] = useState<AnnouncementAudienceFilter>('all')
  const [withdrawTargetId, setWithdrawTargetId] = useState<string | null>(null)
  const [lastWithdrawnTitle, setLastWithdrawnTitle] = useState<string | null>(null)
  const visibleAnnouncements = useMemo(
    () => searchAnnouncements(announcements, { query, audience: audienceFilter }),
    [announcements, query, audienceFilter],
  )
  const counts = useMemo(() => countAnnouncementsByAudience(announcements), [announcements])
  const withdrawTarget = announcements.find((announcement) => announcement.id === withdrawTargetId) ?? null

  function clearFilters() {
    setQuery('')
    setAudienceFilter('all')
  }

  function confirmWithdraw() {
    if (!withdrawTarget) return
    const withdrawnAt = new Date().toISOString()
    setAnnouncements((current) =>
      current.map((announcement) =>
        announcement.id === withdrawTarget.id ? withdrawAnnouncement(announcement, withdrawnAt) : announcement,
      ),
    )
    setLastWithdrawnTitle(withdrawTarget.title)
    setWithdrawTargetId(null)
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
    withdrawTarget,
    requestWithdraw: setWithdrawTargetId,
    cancelWithdraw: () => setWithdrawTargetId(null),
    confirmWithdraw,
    lastWithdrawnTitle,
  }
}

export type AnnouncementListController = ReturnType<typeof useAnnouncementList>
