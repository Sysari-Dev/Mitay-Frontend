'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { changePasswordSchema, type ChangePasswordFormValues } from '@mitay/core/identity'

const SIMULATED_SAVE_DELAY_MS = 900

const EMPTY_VALUES: ChangePasswordFormValues = { currentPassword: '', newPassword: '', confirmPassword: '' }

export function useChangePasswordForm() {
  const [wasChanged, setWasChanged] = useState(false)
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  })
  const onSubmit = form.handleSubmit(async () => {
    setWasChanged(false)
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_DELAY_MS))
    form.reset(EMPTY_VALUES)
    setWasChanged(true)
  })
  return { form, onSubmit, wasChanged }
}
