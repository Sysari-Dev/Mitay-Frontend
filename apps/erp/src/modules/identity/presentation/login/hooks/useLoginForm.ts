'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type Credentials, type LoginFormInput } from '@mitay/core/identity'
import { buildVerifyEmailPath } from '@/modules/identity/presentation/shared/verifyEmailPath'

const SIMULATED_REQUEST_MS = 1100
const HOME_PATH = '/'
const INVALID_CREDENTIALS_MESSAGE = 'Correo o contraseña incorrectos. Revisa tus datos e inténtalo de nuevo.'
const EMPTY_VALUES: LoginFormInput = { email: '', password: '' }

export type LoginPendingAction = 'password' | 'google' | null

function simulateRequest() {
  return new Promise((resolve) => setTimeout(resolve, SIMULATED_REQUEST_MS))
}

type LoginPreviewOutcome = 'invalid-credentials' | 'email-not-verified' | null

function readPreviewOutcome(): LoginPreviewOutcome {
  if (process.env.NODE_ENV === 'production') return null
  const state = new URLSearchParams(window.location.search).get('state')
  if (state === 'error') return 'invalid-credentials'
  if (state === 'unverified') return 'email-not-verified'
  return null
}

export function useLoginForm() {
  const router = useRouter()
  const [pendingAction, setPendingAction] = useState<LoginPendingAction>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const form = useForm<LoginFormInput, unknown, Credentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  })

  const onSubmit = form.handleSubmit(async ({ email }) => {
    setServerError(null)
    setPendingAction('password')
    await simulateRequest()
    const outcome = readPreviewOutcome()
    if (outcome === 'email-not-verified') {
      router.push(buildVerifyEmailPath(email))
      return
    }
    if (outcome === 'invalid-credentials') {
      setPendingAction(null)
      setServerError(INVALID_CREDENTIALS_MESSAGE)
      form.setFocus('password')
      return
    }
    router.replace(HOME_PATH)
  })

  async function continueWithGoogle() {
    setServerError(null)
    setPendingAction('google')
    await simulateRequest()
    router.replace(HOME_PATH)
  }

  return { form, onSubmit, continueWithGoogle, pendingAction, serverError }
}
