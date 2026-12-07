import { Suspense } from 'react'
import { AnnouncementsBody } from '@/modules/notifications/presentation/announcements/AnnouncementsBody'
import { AnnouncementsContent } from '@/modules/notifications/presentation/announcements/AnnouncementsContent'

export function AnnouncementsView() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Suspense fallback={<AnnouncementsBody />}>
        <AnnouncementsContent />
      </Suspense>
    </div>
  )
}
