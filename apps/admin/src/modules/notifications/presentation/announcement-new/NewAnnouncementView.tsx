import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { NewAnnouncementBody } from '@/modules/notifications/presentation/announcement-new/NewAnnouncementBody'

export function NewAnnouncementView() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Button asChild variant="link" color="neutral" size="sm" className="self-start">
        <Link href="/announcements">
          <ArrowLeft aria-hidden />
          Avisos
        </Link>
      </Button>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Nuevo aviso</h1>
        <p className="text-muted-foreground">Para todos los restaurantes o para uno en particular.</p>
      </header>
      <NewAnnouncementBody />
    </div>
  )
}
