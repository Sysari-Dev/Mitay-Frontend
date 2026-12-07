'use client'

import { useFormContext, useWatch } from 'react-hook-form'
import type { AnnouncementFormInput } from '@mitay/core/notifications'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { NoticePreview } from '@/modules/notifications/presentation/announcement-new/components/NoticePreview'

export function AnnouncementPreviewSection() {
  const { control } = useFormContext<AnnouncementFormInput>()
  const [level, title, message, linkUrl] = useWatch({ control, name: ['level', 'title', 'message', 'linkUrl'] })
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Así lo verá el restaurante</CardTitle>
          <CardDescription>En la campana de avisos de su panel.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <NoticePreview level={level} title={title.trim()} message={message.trim()} linkUrl={linkUrl.trim()} />
      </CardContent>
    </Card>
  )
}
