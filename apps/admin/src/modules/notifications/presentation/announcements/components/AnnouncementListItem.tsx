import { Store, UsersRound } from 'lucide-react'
import { getReadShare, type Announcement } from '@mitay/core/notifications'
import { StatusBadge } from '@mitay/ui/molecules/status-badge'
import { DataListRow } from '@mitay/ui/organisms/data-list'
import { formatAudience, formatSentAt, noticeLevelLabels } from '@/modules/notifications/presentation/shared/announcementCopy'

export const announcementListColumns = ['Aviso', 'Para', 'Leído', 'Enviado']

export const announcementListGridClassName = 'md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_7rem_11.5rem]'

const percentFormatter = new Intl.NumberFormat('es-PE', { style: 'percent', maximumFractionDigits: 0 })

function formatReads(announcement: Announcement): string {
  if (announcement.recipientCount === 1) return announcement.readCount === 1 ? 'Leído' : 'Sin leer'
  return `${announcement.readCount} de ${announcement.recipientCount}`
}

export function AnnouncementListItem({ announcement }: { announcement: Announcement }) {
  const isBroadcast = announcement.audience.kind === 'all'
  const AudienceIcon = isBroadcast ? UsersRound : Store
  return (
    <DataListRow gridClassName={announcementListGridClassName}>
      <div className="flex min-w-0 flex-1 flex-col gap-2 md:contents">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold">{announcement.title}</span>
            {announcement.level === 'alert' && <StatusBadge tone="warning">{noticeLevelLabels.alert}</StatusBadge>}
            {announcement.origin === 'system' && <StatusBadge tone="neutral">Automático</StatusBadge>}
          </div>
          <p className="text-muted-foreground line-clamp-2 text-sm">{announcement.message}</p>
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
      </div>
    </DataListRow>
  )
}
