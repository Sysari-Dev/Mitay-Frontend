'use client'

import { useState } from 'react'
import {
  countNoticesByFilter,
  filterNotices,
  markAllNoticesAsRead,
  markNoticeAsRead,
  sortNoticesByNewest,
  type NoticeFilter,
} from '@mitay/core/notifications'
import { noticesFixture } from '@/modules/notifications/presentation/shared/fixtures/noticesFixture'

export function useNotices() {
  const [notices, setNotices] = useState(() => sortNoticesByNewest(noticesFixture))
  const [filter, setFilter] = useState<NoticeFilter>('all')
  const counts = countNoticesByFilter(notices)

  return {
    filter,
    counts,
    visibleNotices: filterNotices(notices, filter),
    setFilter,
    markAsRead: (id: string) => setNotices((current) => markNoticeAsRead(current, id)),
    markAllAsRead: () => setNotices(markAllNoticesAsRead),
  }
}
