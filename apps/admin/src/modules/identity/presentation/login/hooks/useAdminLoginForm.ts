'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type Credentials, type LoginFormInput } from '@mitay/core/identity'

const SIMULATED_REQUEST_MS = 1100
const AFTER_LOGIN_PATH = '/'
const INVALID_CREDENTIALS_MESSAGE = 'Correo o contraseña incorrectos.'
const EMPTY_VALUES: LoginFormInput = { email: '', password: '' }

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function isPreviewingInvalidCredentials() {
  if (process.env.NODE_ENV === 'production') return false
  return new URLSearchParams(window.location.search).get('state') === 'error'
}

export function useAdminLoginForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const form = useForm<LoginFormInput, unknown, Credentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  })

  const onSubmit = form.handleSubmit(async () => {
    setServerError(null)
    await wait(SIMULATED_REQUEST_MS)
    if (isPreviewingInvalidCredentials()) {
      setServerError(INVALID_CREDENTIALS_MESSAGE)
      form.resetField('password')
      form.setFocus('password')
      return
    }
    setIsRedirecting(true)
    router.replace(AFTER_LOGIN_PATH)
  })

  return {
    form,
    onSubmit,
    serverError,
    isSubmitting: form.formState.isSubmitting || isRedirecting,
  }
}
