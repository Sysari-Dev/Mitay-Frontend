'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  emailVerificationSchema,
  readVerificationEmail,
  VERIFICATION_RESEND_COOLDOWN_SECONDS,
  type EmailVerificationErrorCode,
  type EmailVerificationFormInput,
  type EmailVerificationFormValues,
  type EmailVerificationRequest,
} from '@mitay/core/identity'
import { VERIFY_EMAIL_QUERY_KEY } from '@/modules/identity/presentation/shared/verifyEmailPath'

const SIMULATED_VERIFY_MS = 1100
const SIMULATED_RESEND_MS = 800
const AFTER_VERIFY_PATH = '/'

const VERIFICATION_ERROR_MESSAGES: Record<EmailVerificationErrorCode, string> = {
  INVALID_CODE: 'El código no es correcto. Revísalo e inténtalo de nuevo.',
  CODE_EXPIRED: 'Este código ya venció. Pide uno nuevo con «Reenviar código».',
}

const PREVIEW_ERRORS: Record<string, EmailVerificationErrorCode> = {
  error: 'INVALID_CODE',
  expired: 'CODE_EXPIRED',
}

export type ResendStatus = 'idle' | 'sending' | 'sent'

class EmailVerificationError extends Error {
  constructor(readonly code: EmailVerificationErrorCode) {
    super(code)
  }
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function readPreviewError(): EmailVerificationErrorCode | null {
  if (process.env.NODE_ENV === 'production') return null
  const state = new URLSearchParams(window.location.search).get('state')
  return state ? (PREVIEW_ERRORS[state] ?? null) : null
}

async function simulateVerification(request: EmailVerificationRequest) {
  await wait(SIMULATED_VERIFY_MS)
  const previewError = readPreviewError()
  if (previewError) throw new EmailVerificationError(previewError)
  return request.email
}

function subscribeToNothing() {
  return () => {}
}

function readSearch() {
  return window.location.search
}

function readServerSearch() {
  return null
}

function useVerificationEmail() {
  const search = useSyncExternalStore(subscribeToNothing, readSearch, readServerSearch)
  return search === null ? null : readVerificationEmail(new URLSearchParams(search).get(VERIFY_EMAIL_QUERY_KEY))
}

export function useVerifyEmail() {
  const router = useRouter()
  const email = useVerificationEmail()
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [resendStatus, setResendStatus] = useState<ResendStatus>('idle')
  const [secondsUntilResend, setSecondsUntilResend] = useState(VERIFICATION_RESEND_COOLDOWN_SECONDS)
  const form = useForm<EmailVerificationFormInput, unknown, EmailVerificationFormValues>({
    resolver: zodResolver(emailVerificationSchema),
    defaultValues: { code: '' },
    mode: 'onSubmit',
  })

  useEffect(() => {
    if (secondsUntilResend <= 0) return
    const timer = setTimeout(() => setSecondsUntilResend((seconds) => seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsUntilResend])

  useEffect(() => {
    if (resendStatus === 'sent') form.setFocus('code')
  }, [resendStatus, form])

  const onSubmit = form.handleSubmit(async ({ code }) => {
    try {
      await simulateVerification({ email: email ?? '', code })
      setIsRedirecting(true)
      router.replace(AFTER_VERIFY_PATH)
    } catch (error) {
      if (!(error instanceof EmailVerificationError)) throw error
      form.setError('code', { type: 'server', message: VERIFICATION_ERROR_MESSAGES[error.code] }, { shouldFocus: true })
    }
  })

  async function resendCode() {
    setResendStatus('sending')
    await wait(SIMULATED_RESEND_MS)
    form.reset({ code: '' })
    setResendStatus('sent')
    setSecondsUntilResend(VERIFICATION_RESEND_COOLDOWN_SECONDS)
  }

  return {
    form,
    email,
    onSubmit,
    isSubmitting: form.formState.isSubmitting || isRedirecting,
    resendCode,
    resendStatus,
    secondsUntilResend,
  }
}
