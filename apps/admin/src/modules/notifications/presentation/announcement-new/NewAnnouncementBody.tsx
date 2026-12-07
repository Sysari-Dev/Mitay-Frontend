'use client'

import { FormProvider } from 'react-hook-form'
import type { AnnouncementRequest } from '@mitay/core/notifications'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { FormActionsBar } from '@mitay/ui/molecules/form-actions-bar'
import { useAnnouncementForm } from '@/modules/notifications/presentation/announcement-new/hooks/useAnnouncementForm'
import { AnnouncementAudienceSection } from '@/modules/notifications/presentation/announcement-new/sections/AnnouncementAudienceSection'
import { AnnouncementContentSection } from '@/modules/notifications/presentation/announcement-new/sections/AnnouncementContentSection'
import { AnnouncementPreviewSection } from '@/modules/notifications/presentation/announcement-new/sections/AnnouncementPreviewSection'
import { AnnouncementTemplatesSection } from '@/modules/notifications/presentation/announcement-new/sections/AnnouncementTemplatesSection'
import { recipientRestaurantsFixture } from '@/modules/notifications/presentation/shared/fixtures/announcementsFixture'

function confirmTitle(request: AnnouncementRequest | null): string {
  if (!request || request.audience.kind === 'all') {
    return `¿Enviar a los ${recipientRestaurantsFixture.length} restaurantes?`
  }
  const { restaurantId } = request.audience
  const name = recipientRestaurantsFixture.find((restaurant) => restaurant.id === restaurantId)?.name
  return `¿Enviar a ${name ?? 'este restaurante'}?`
}

export function NewAnnouncementBody() {
  const { form, onSubmit, pendingRequest, isSending, confirmSend, cancelSend, applyTemplate } = useAnnouncementForm()
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={onSubmit} aria-label="Nuevo aviso" className="flex flex-col gap-6">
        <AnnouncementTemplatesSection onApply={applyTemplate} />
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="flex flex-col gap-6">
            <AnnouncementAudienceSection restaurants={recipientRestaurantsFixture} />
            <AnnouncementContentSection />
          </div>
          <div className="lg:sticky lg:top-6">
            <AnnouncementPreviewSection />
          </div>
        </div>
        <FormActionsBar
          isDirty={form.formState.isDirty}
          isSubmitting={isSending}
          submitLabel="Enviar aviso"
          submittingLabel="Enviando…"
          idleMessage="Escribe el aviso o elige una plantilla"
          dirtyMessage="Revisa la vista previa antes de enviar"
          cancelHref="/announcements"
        />
      </form>
      <ConfirmDialog
        open={pendingRequest !== null && !isSending}
        onOpenChange={(open) => {
          if (!open) cancelSend()
        }}
        title={confirmTitle(pendingRequest)}
        description="Lo verán en la campana de su panel. Un aviso enviado no se puede editar ni borrar."
        confirmLabel="Enviar aviso"
        tone="primary"
        onConfirm={confirmSend}
      />
    </FormProvider>
  )
}
