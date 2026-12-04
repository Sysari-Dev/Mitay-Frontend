'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { changePasswordSchema, type ChangePasswordFormValues } from '@mitay/core/identity'

const SIMULATED_SAVE_DELAY_MS = 900
const WRONG_PASSWORD_MESSAGE = 'La contraseña actual no es correcta.'
const EMPTY_VALUES: ChangePasswordFormValues = { currentPassword: '', newPassword: '', confirmPassword: '' }

function isPreviewingWrongPassword() {
  if (process.env.NODE_ENV === 'production') return false
  return new URLSearchParams(window.location.search).get('state') === 'error'
}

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
    if (isPreviewingWrongPassword()) {
      form.setError('currentPassword', { type: 'server', message: WRONG_PASSWORD_MESSAGE }, { shouldFocus: true })
      return
    }
    form.reset(EMPTY_VALUES)
    setWasChanged(true)
  })

  return { form, onSubmit, wasChanged }
}
