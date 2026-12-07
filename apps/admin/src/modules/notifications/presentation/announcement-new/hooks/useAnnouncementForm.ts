'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  announcementFormSchema,
  toAnnouncementRequest,
  type AnnouncementFormInput,
  type AnnouncementFormValues,
  type AnnouncementRequest,
} from '@mitay/core/notifications'
import type { AnnouncementTemplate } from '@/modules/notifications/presentation/announcement-new/announcementTemplates'

const SIMULATED_SEND_DELAY_MS = 900

const EMPTY_VALUES: AnnouncementFormInput = {
  audience: 'all',
  restaurantId: '',
  level: 'info',
  title: '',
  message: '',
  linkUrl: '',
}

export function useAnnouncementForm() {
  const router = useRouter()
  const form = useForm<AnnouncementFormInput, unknown, AnnouncementFormValues>({
    resolver: zodResolver(announcementFormSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  })
  const [pendingRequest, setPendingRequest] = useState<AnnouncementRequest | null>(null)
  const [isSending, setIsSending] = useState(false)

  const onSubmit = form.handleSubmit((values) => setPendingRequest(toAnnouncementRequest(values)))

  async function confirmSend() {
    if (!pendingRequest) return
    setIsSending(true)
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_SEND_DELAY_MS))
    router.push(`/announcements?sent=${pendingRequest.audience.kind}`)
  }

  function cancelSend() {
    setPendingRequest(null)
  }

  function applyTemplate(template: AnnouncementTemplate) {
    form.reset({ ...form.getValues(), ...template.values }, { keepDefaultValues: true })
  }

  return { form, onSubmit, pendingRequest, isSending, confirmSend, cancelSend, applyTemplate }
}

export type AnnouncementFormController = ReturnType<typeof useAnnouncementForm>
