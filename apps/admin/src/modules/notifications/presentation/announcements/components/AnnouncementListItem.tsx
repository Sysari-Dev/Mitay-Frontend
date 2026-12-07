import { Store, Undo2, UsersRound } from 'lucide-react'
import { canWithdrawAnnouncement, getReadShare, type Announcement } from '@mitay/core/notifications'
import { Button } from '@mitay/ui/atoms/button'
import { StatusBadge } from '@mitay/ui/molecules/status-badge'
import { DataListRow } from '@mitay/ui/organisms/data-list'
import { cn } from '@mitay/ui/lib/utils'
import { formatAudience, formatSentAt, noticeLevelLabels } from '@/modules/notifications/presentation/shared/announcementCopy'

export const announcementListColumns = ['Aviso', 'Para', 'Leído', 'Enviado', '']

export const announcementListGridClassName = 'md:grid-cols-[minmax(0,1.5fr)_minmax(11.5rem,1fr)_6rem_11rem_6rem]'

const percentFormatter = new Intl.NumberFormat('es-PE', { style: 'percent', maximumFractionDigits: 0 })

function formatReads(announcement: Announcement): string {
  if (announcement.recipientCount === 1) return announcement.readCount === 1 ? 'Leído' : 'Sin leer'
  return `${announcement.readCount} de ${announcement.recipientCount}`
}

type AnnouncementListItemProps = {
  announcement: Announcement
  onWithdraw: (id: string) => void
}

export function AnnouncementListItem({ announcement, onWithdraw }: AnnouncementListItemProps) {
  const isBroadcast = announcement.audience.kind === 'all'
  const isWithdrawn = announcement.withdrawnAt !== null
  const AudienceIcon = isBroadcast ? UsersRound : Store
  return (
    <DataListRow gridClassName={announcementListGridClassName} className={cn(isWithdrawn && 'bg-muted/40')}>
      <div className="flex min-w-0 flex-1 flex-col gap-2 md:contents">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className={cn('font-semibold', isWithdrawn && 'text-muted-foreground line-through')}>{announcement.title}</span>
            {isWithdrawn && <StatusBadge tone="destructive">Retirado</StatusBadge>}
            {!isWithdrawn && announcement.level === 'alert' && <StatusBadge tone="warning">{noticeLevelLabels.alert}</StatusBadge>}
            {announcement.origin === 'system' && <StatusBadge tone="neutral">Automático</StatusBadge>}
          </div>
          <p className="text-muted-foreground line-clamp-2 text-sm">{announcement.message}</p>
          {announcement.withdrawnAt && (
            <p className="text-muted-foreground text-xs">
              Retirado el <time dateTime={announcement.withdrawnAt}>{formatSentAt(announcement.withdrawnAt)}</time>; ya no aparece
              en la campana de los restaurantes.
            </p>
          )}
        </div>
        <span className="flex min-w-0 items-center gap-2 text-sm">
          <AudienceIcon aria-hidden className="text-muted-foreground size-4 shrink-0" />
          <span className="sr-only">Para: </span>
          <span className="truncate">{formatAudience(announcement.audience)}</span>
        </span>
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tabular-nums md:contents">
          <span className="md:text-foreground">
            <span className="md:sr-only">Lectura: </span>
            {formatReads(announcement)}
            {announcement.recipientCount > 1 && (
              <span className="text-muted-foreground"> · {percentFormatter.format(getReadShare(announcement))}</span>
            )}
          </span>
          <time dateTime={announcement.sentAt} className="whitespace-nowrap">
            <span className="md:sr-only">Enviado el </span>
            {formatSentAt(announcement.sentAt)}
          </time>
        </div>
        <div className="flex md:justify-end">
          {canWithdrawAnnouncement(announcement) && (
            <Button
              variant="ghost"
              color="destructive"
              size="sm"
              aria-label={`Retirar aviso: ${announcement.title}`}
              onClick={() => onWithdraw(announcement.id)}
              className="-ml-3 md:ml-0"
            >
              <Undo2 aria-hidden />
              Retirar
            </Button>
          )}
        </div>
      </div>
    </DataListRow>
  )
}
