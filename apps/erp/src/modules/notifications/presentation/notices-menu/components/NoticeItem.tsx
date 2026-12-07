import { ExternalLink, Info, TriangleAlert } from 'lucide-react'
import type { Notice } from '@mitay/core/notifications'
import { Button } from '@mitay/ui/atoms/button'
import { cn } from '@mitay/ui/lib/utils'
import { formatRelativeTime } from '@mitay/utils'

type NoticeItemProps = {
  notice: Notice
  now: Date
  onRead: (id: string) => void
}

export function NoticeItem({ notice, now, onRead }: NoticeItemProps) {
  const isAlert = notice.level === 'alert'

  return (
    <div className={cn('flex flex-col rounded-lg', !notice.isRead && 'bg-accent/50')}>
      <Button
        variant="ghost"
        color="neutral"
        onClick={() => onRead(notice.id)}
        className="h-auto w-full items-start justify-start gap-3 rounded-lg px-3 py-3 text-left font-normal whitespace-normal"
      >
        <span
          aria-hidden
          className={cn(
            'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full [&_svg]:size-4',
            isAlert ? 'bg-warning/15 text-warning-foreground dark:text-warning' : 'bg-info/15 text-info',
          )}
        >
          {isAlert ? <TriangleAlert /> : <Info />}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn('text-sm', notice.isRead ? 'font-medium' : 'font-semibold')}>{notice.title}</span>
          <span className="text-muted-foreground line-clamp-3 text-sm">{notice.message}</span>
          <span className={cn('text-xs', notice.isRead ? 'text-muted-foreground' : 'text-primary font-semibold')}>
            <time dateTime={notice.createdAt}>{formatRelativeTime(new Date(notice.createdAt), now)}</time>
            {isAlert && <span className="sr-only">. Importante</span>}
            {!notice.isRead && <span className="sr-only">. Sin leer</span>}
          </span>
        </span>
        {!notice.isRead && <span aria-hidden className="bg-primary mt-2 size-2.5 shrink-0 rounded-full" />}
      </Button>
      {notice.linkUrl && (
        <Button asChild variant="link" color="primary" size="sm" className="mb-2 ml-15 self-start">
          <a href={notice.linkUrl} target="_blank" rel="noopener noreferrer" onClick={() => onRead(notice.id)}>
            Abrir enlace
            <ExternalLink aria-hidden />
            <span className="sr-only">(se abre en otra pestaña)</span>
          </a>
        </Button>
      )}
    </div>
  )
}
