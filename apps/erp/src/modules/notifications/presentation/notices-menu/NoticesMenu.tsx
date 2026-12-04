'use client'

import { Bell } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Popover, PopoverContent, PopoverTrigger } from '@mitay/ui/atoms/popover'
import { NoticesPanel } from '@/modules/notifications/presentation/notices-menu/components/NoticesPanel'
import { useNotices } from '@/modules/notifications/presentation/notices-menu/hooks/useNotices'

const MAX_BADGE_COUNT = 9

export function NoticesMenu() {
  const { filter, counts, visibleNotices, setFilter, markAsRead, markAllAsRead } = useNotices()
  const unread = counts.unread

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          color="neutral"
          size="icon"
          className="relative rounded-full"
          aria-label={unread > 0 ? `Avisos, ${unread} sin leer` : 'Avisos'}
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span
              aria-hidden
              className="bg-primary text-primary-foreground ring-background absolute top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs leading-none font-semibold tabular-nums ring-2"
            >
              {unread > MAX_BADGE_COUNT ? `${MAX_BADGE_COUNT}+` : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Avisos" className="w-[calc(100vw-2rem)] p-0 sm:w-96">
        <NoticesPanel
          filter={filter}
          counts={counts}
          notices={visibleNotices}
          onFilterChange={setFilter}
          onRead={markAsRead}
          onReadAll={markAllAsRead}
        />
      </PopoverContent>
    </Popover>
  )
}
