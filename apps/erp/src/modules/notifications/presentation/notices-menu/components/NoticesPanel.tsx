'use client'

import { useState } from 'react'
import { BellOff, CheckCheck } from 'lucide-react'
import type { Notice, NoticeFilter } from '@mitay/core/notifications'
import { Button } from '@mitay/ui/atoms/button'
import { FilterChip } from '@/shared/components/FilterChip'
import { NoticeItem } from '@/modules/notifications/presentation/notices-menu/components/NoticeItem'

const NOTICE_FILTERS: { id: NoticeFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'unread', label: 'No leídas' },
  { id: 'read', label: 'Leídas' },
]

const EMPTY_MESSAGES: Record<NoticeFilter, string> = {
  all: 'Aún no tienes avisos. Aquí te contaremos novedades de MITAY y de tu cuenta.',
  unread: 'Estás al día: no tienes avisos sin leer.',
  read: 'Todavía no has leído ningún aviso.',
}

type NoticesPanelProps = {
  filter: NoticeFilter
  counts: Record<NoticeFilter, number>
  notices: Notice[]
  onFilterChange: (filter: NoticeFilter) => void
  onRead: (id: string) => void
  onReadAll: () => void
}

export function NoticesPanel({ filter, counts, notices, onFilterChange, onRead, onReadAll }: NoticesPanelProps) {
  const [now] = useState(() => new Date())

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
        <h2 className="text-base font-semibold">Avisos</h2>
        <Button variant="ghost" color="primary" size="sm" disabled={counts.unread === 0} onClick={onReadAll}>
          <CheckCheck />
          Marcar todas como leídas
        </Button>
      </div>
      <div role="group" aria-label="Filtrar avisos" className="flex gap-2 overflow-x-auto px-4 pb-3">
        {NOTICE_FILTERS.map((option) => (
          <FilterChip
            key={option.id}
            label={option.label}
            count={counts[option.id]}
            isActive={filter === option.id}
            onClick={() => onFilterChange(option.id)}
          />
        ))}
      </div>
      <div className="border-border max-h-96 overflow-y-auto border-t p-2">
        {notices.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
            <span aria-hidden className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full">
              <BellOff className="size-6" />
            </span>
            <p className="text-muted-foreground text-sm">{EMPTY_MESSAGES[filter]}</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-1">
            {notices.map((notice) => (
              <li key={notice.id}>
                <NoticeItem notice={notice} now={now} onRead={onRead} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
