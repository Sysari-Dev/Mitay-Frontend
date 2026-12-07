'use client'

import { FileText } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import {
  announcementTemplates,
  type AnnouncementTemplate,
} from '@/modules/notifications/presentation/announcement-new/announcementTemplates'

export function AnnouncementTemplatesSection({ onApply }: { onApply: (template: AnnouncementTemplate) => void }) {
  return (
    <section aria-labelledby="announcement-templates-title" className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <h2 id="announcement-templates-title" className="text-sm font-medium">
          Empezar desde una plantilla
        </h2>
        <p className="text-muted-foreground text-sm">Rellena el aviso; luego puedes cambiar lo que quieras.</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {announcementTemplates.map((template) => (
          <li key={template.id}>
            <Button type="button" variant="outline" color="neutral" size="sm" onClick={() => onApply(template)}>
              <FileText aria-hidden />
              {template.label}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
