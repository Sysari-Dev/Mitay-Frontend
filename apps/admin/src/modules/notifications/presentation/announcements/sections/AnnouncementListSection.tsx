'use client'

import Link from 'next/link'
import { Megaphone, SearchX } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { DataList, DataListSkeleton } from '@mitay/ui/organisms/data-list'
import {
  AnnouncementListItem,
  announcementListColumns,
  announcementListGridClassName,
} from '@/modules/notifications/presentation/announcements/components/AnnouncementListItem'
import type { AnnouncementListController } from '@/modules/notifications/presentation/announcements/hooks/useAnnouncementList'

export function AnnouncementListSection({ list }: { list?: AnnouncementListController }) {
  if (!list) return <DataListSkeleton columns={announcementListColumns} gridClassName={announcementListGridClassName} />
  if (list.totalCount === 0) {
    return (
      <EmptyState
        icon={<Megaphone />}
        title="Aún no has enviado avisos"
        description="Los avisos llegan a la campana del panel de cada restaurante. Úsalos para novedades, consejos o temas de su cuenta."
        action={
          <Button asChild>
            <Link href="/announcements/new">Escribir el primer aviso</Link>
          </Button>
        }
      />
    )
  }
  if (list.announcements.length === 0) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="Ningún aviso coincide"
        description="Prueba con otro título o restaurante, o quita el filtro."
        action={
          <Button variant="outline" color="neutral" onClick={list.clearFilters}>
            Limpiar filtros
          </Button>
        }
      />
    )
  }
  return (
    <DataList label="Avisos enviados" columns={announcementListColumns} gridClassName={announcementListGridClassName}>
      {list.announcements.map((announcement) => (
        <AnnouncementListItem key={announcement.id} announcement={announcement} />
      ))}
    </DataList>
  )
}
