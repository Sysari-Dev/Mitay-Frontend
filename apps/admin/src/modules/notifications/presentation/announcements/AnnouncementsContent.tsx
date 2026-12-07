'use client'

import { useSearchParams } from 'next/navigation'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { AnnouncementsBody } from '@/modules/notifications/presentation/announcements/AnnouncementsBody'
import { useAnnouncementList } from '@/modules/notifications/presentation/announcements/hooks/useAnnouncementList'
import { announcementsFixture } from '@/modules/notifications/presentation/shared/fixtures/announcementsFixture'

const SENT_MESSAGES: Record<string, string> = {
  all: 'Aviso enviado a todos los restaurantes. Lo verán en la campana de su panel.',
  restaurant: 'Aviso enviado al restaurante. Lo verá en la campana de su panel.',
}

export function AnnouncementsContent() {
  const status = usePreviewState()
  const sent = useSearchParams().get('sent')
  const list = useAnnouncementList(status === 'empty' ? [] : announcementsFixture)
  if (status === 'loading') return <AnnouncementsBody />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar los avisos" />
  }
  return <AnnouncementsBody list={list} sentMessage={sent ? SENT_MESSAGES[sent] : null} />
}
