'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { suspendAccountFormSchema, type SuspendAccountFormValues } from '@mitay/core/administration'

const SIMULATED_SAVE_DELAY_MS = 800
const EMPTY_VALUES: SuspendAccountFormValues = { reason: '' }

export function useSuspendAccountForm(onSuspended: (reason: string) => void) {
  const form = useForm<SuspendAccountFormValues>({
    resolver: zodResolver(suspendAccountFormSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  })

  const onSubmit = form.handleSubmit(async ({ reason }) => {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_DELAY_MS))
    onSuspended(reason)
    form.reset(EMPTY_VALUES)
  })

  return { form, onSubmit }
}
