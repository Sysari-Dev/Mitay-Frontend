import { ExternalLink, Info, TriangleAlert } from 'lucide-react'
import type { NoticeLevel } from '@mitay/core/notifications'
import { cn } from '@mitay/ui/lib/utils'

type NoticePreviewProps = {
  level: NoticeLevel
  title: string
  message: string
  linkUrl: string
}

export function NoticePreview({ level, title, message, linkUrl }: NoticePreviewProps) {
  const isAlert = level === 'alert'
  return (
    <div className="bg-accent/50 flex flex-col gap-2 rounded-lg p-3">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className={cn(
            'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full [&_svg]:size-4',
            isAlert ? 'bg-warning/15 text-warning-foreground dark:text-warning' : 'bg-info/15 text-info',
          )}
        >
          {isAlert ? <TriangleAlert /> : <Info />}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className={cn('text-sm font-semibold break-words', !title && 'text-muted-foreground')}>
            {title || 'Título del aviso'}
          </p>
          <p className="text-muted-foreground text-sm break-words whitespace-pre-line">
            {message || 'Aquí aparecerá tu mensaje.'}
          </p>
          <p className="text-primary text-xs font-semibold">Hace un momento</p>
        </div>
        <span aria-hidden className="bg-primary mt-2 size-2.5 shrink-0 rounded-full" />
      </div>
      {linkUrl && (
        <span className="text-primary ml-12 flex items-center gap-1.5 text-sm font-medium">
          Abrir enlace
          <ExternalLink aria-hidden className="size-4" />
        </span>
      )}
    </div>
  )
}
