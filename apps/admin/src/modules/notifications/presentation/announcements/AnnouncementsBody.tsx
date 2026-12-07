import Link from 'next/link'
import { CircleCheck, Plus } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import type { AnnouncementListController } from '@/modules/notifications/presentation/announcements/hooks/useAnnouncementList'
import { AnnouncementFiltersSection } from '@/modules/notifications/presentation/announcements/sections/AnnouncementFiltersSection'
import { AnnouncementListSection } from '@/modules/notifications/presentation/announcements/sections/AnnouncementListSection'

type AnnouncementsBodyProps = {
  list?: AnnouncementListController
  sentMessage?: string | null
}

export function AnnouncementsBody({ list, sentMessage }: AnnouncementsBodyProps) {
  const statusMessage = list?.lastWithdrawnTitle
    ? `Aviso «${list.lastWithdrawnTitle}» retirado. Ya no aparece en la campana de los restaurantes.`
    : sentMessage
  return (
    <div aria-busy={!list} className="flex flex-col gap-6">
      {!list && (
        <span role="status" className="sr-only">
          Cargando avisos
        </span>
      )}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Avisos</h1>
          {list ? (
            <p className="text-muted-foreground">Mensajes que llegan a la campana del panel de los restaurantes.</p>
          ) : (
            <Skeleton className="h-5 w-80 max-w-full" />
          )}
        </div>
        {list && list.totalCount > 0 && (
          <Button asChild className="sm:self-end">
            <Link href="/announcements/new">
              <Plus aria-hidden />
              Nuevo aviso
            </Link>
          </Button>
        )}
      </header>
      <p role="status" className="empty:hidden">
        {statusMessage && (
          <span className="border-success/30 bg-success/10 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm">
            <CircleCheck aria-hidden className="text-success mt-0.5 size-4 shrink-0" />
            {statusMessage}
          </span>
        )}
      </p>
      {(!list || list.totalCount > 0) && <AnnouncementFiltersSection list={list} />}
      <AnnouncementListSection list={list} />
    </div>
  )
}
