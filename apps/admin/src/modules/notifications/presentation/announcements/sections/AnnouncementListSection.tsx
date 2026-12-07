'use client'

import Link from 'next/link'
import { Megaphone, SearchX } from 'lucide-react'
import type { Announcement } from '@mitay/core/notifications'
import { Button } from '@mitay/ui/atoms/button'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { DataList, DataListSkeleton } from '@mitay/ui/organisms/data-list'
import {
  AnnouncementListItem,
  announcementListColumns,
  announcementListGridClassName,
} from '@/modules/notifications/presentation/announcements/components/AnnouncementListItem'
import type { AnnouncementListController } from '@/modules/notifications/presentation/announcements/hooks/useAnnouncementList'

function describeWithdrawal(announcement: Announcement): string {
  const { recipientCount, readCount, audience } = announcement
  const target =
    audience.kind === 'all' ? `de los ${recipientCount} restaurantes` : `de ${audience.restaurantName}`
  const reads =
    recipientCount === 1
      ? readCount === 1
        ? 'Ya lo leyó.'
        : 'Todavía no lo lee.'
      : readCount === 1
        ? '1 ya lo leyó.'
        : `${readCount} ya lo leyeron.`
  return `«${announcement.title}» desaparecerá de la campana ${target}. ${reads} Seguirá en este historial como retirado y no se puede deshacer.`
}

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
    <>
      <DataList label="Avisos enviados" columns={announcementListColumns} gridClassName={announcementListGridClassName}>
        {list.announcements.map((announcement) => (
          <AnnouncementListItem key={announcement.id} announcement={announcement} onWithdraw={list.requestWithdraw} />
        ))}
      </DataList>
      <ConfirmDialog
        open={list.withdrawTarget !== null}
        onOpenChange={(open) => {
          if (!open) list.cancelWithdraw()
        }}
        title="¿Retirar este aviso?"
        description={list.withdrawTarget ? describeWithdrawal(list.withdrawTarget) : ''}
        confirmLabel="Retirar aviso"
        tone="destructive"
        onConfirm={list.confirmWithdraw}
      />
    </>
  )
}
