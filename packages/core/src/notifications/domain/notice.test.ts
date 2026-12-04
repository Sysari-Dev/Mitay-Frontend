import { describe, expect, it } from 'vitest'
import {
  countNoticesByFilter,
  countUnreadNotices,
  filterNotices,
  markAllNoticesAsRead,
  markNoticeAsRead,
  sortNoticesByNewest,
  type Notice,
} from './notice'

function notice(id: string, isRead: boolean, createdAt: string): Notice {
  return { id, title: `Aviso ${id}`, message: 'Mensaje', level: 'info', createdAt, isRead }
}

const notices = [
  notice('a', false, '2026-12-01T10:00:00.000Z'),
  notice('b', true, '2026-12-03T10:00:00.000Z'),
  notice('c', false, '2026-12-02T10:00:00.000Z'),
]

describe('notices', () => {
  it('counts unread notices', () => {
    expect(countUnreadNotices(notices)).toBe(2)
  })

  it('counts notices for every filter', () => {
    expect(countNoticesByFilter(notices)).toEqual({ all: 3, unread: 2, read: 1 })
  })

  it('filters by read state', () => {
    expect(filterNotices(notices, 'all')).toHaveLength(3)
    expect(filterNotices(notices, 'unread').map((item) => item.id)).toEqual(['a', 'c'])
    expect(filterNotices(notices, 'read').map((item) => item.id)).toEqual(['b'])
  })

  it('sorts newest first without mutating the input', () => {
    expect(sortNoticesByNewest(notices).map((item) => item.id)).toEqual(['b', 'c', 'a'])
    expect(notices.map((item) => item.id)).toEqual(['a', 'b', 'c'])
  })

  it('marks one or all notices as read', () => {
    expect(countUnreadNotices(markNoticeAsRead(notices, 'a'))).toBe(1)
    expect(countUnreadNotices(markAllNoticesAsRead(notices))).toBe(0)
  })
})
