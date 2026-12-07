export type NoticeLevel = 'info' | 'alert'

export type NoticeFilter = 'all' | 'unread' | 'read'

export type Notice = {
  id: string
  title: string
  message: string
  level: NoticeLevel
  linkUrl?: string | null
  createdAt: string
  isRead: boolean
}

export function countUnreadNotices(notices: Notice[]): number {
  return notices.filter((notice) => !notice.isRead).length
}

export function countNoticesByFilter(notices: Notice[]): Record<NoticeFilter, number> {
  const unread = countUnreadNotices(notices)
  return { all: notices.length, unread, read: notices.length - unread }
}

export function filterNotices(notices: Notice[], filter: NoticeFilter): Notice[] {
  if (filter === 'unread') return notices.filter((notice) => !notice.isRead)
  if (filter === 'read') return notices.filter((notice) => notice.isRead)
  return notices
}

export function sortNoticesByNewest(notices: Notice[]): Notice[] {
  return [...notices].sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt))
}

export function markNoticeAsRead(notices: Notice[], id: string): Notice[] {
  return notices.map((notice) => (notice.id === id ? { ...notice, isRead: true } : notice))
}

export function markAllNoticesAsRead(notices: Notice[]): Notice[] {
  return notices.map((notice) => (notice.isRead ? notice : { ...notice, isRead: true }))
}
