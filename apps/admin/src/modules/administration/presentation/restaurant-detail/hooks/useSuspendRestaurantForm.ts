'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { suspendRestaurantFormSchema, type SuspendRestaurantFormValues } from '@mitay/core/administration'

const SIMULATED_SAVE_DELAY_MS = 800
const EMPTY_VALUES: SuspendRestaurantFormValues = { reason: '' }

export function useSuspendRestaurantForm(onSuspended: (reason: string) => void) {
  const form = useForm<SuspendRestaurantFormValues>({
    resolver: zodResolver(suspendRestaurantFormSchema),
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
