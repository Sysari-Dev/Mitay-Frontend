'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  getStepOfField,
  REGISTER_STEP_FIELDS,
  REGISTER_STEPS,
  REGISTRATION_CONFLICT_FIELD,
  registerSchema,
  toRestaurantRegistrationRequest,
  type RegisterFormInput,
  type RegisterFormValues,
  type RegistrationConflictCode,
  type RestaurantRegistrationRequest,
  type RestaurantRegistrationResult,
} from '@mitay/core/identity'
import { getInitialServiceAreaSelection } from '@mitay/core/shared-kernel'
import { serviceAreaFixture } from '@/shared/fixtures/serviceAreaFixture'
import { buildVerifyEmailPath } from '@/modules/identity/presentation/shared/verifyEmailPath'

const SIMULATED_REQUEST_MS = 1300

const CONFLICT_MESSAGES: Record<RegistrationConflictCode, string> = {
  RUC_TAKEN: 'Ya hay un restaurante registrado con este RUC. Si es tuyo, ingresa con esa cuenta o escríbenos.',
  EMAIL_TAKEN: 'Este correo ya tiene una cuenta. Ingresa con él o usa otro correo.',
}

const PREVIEW_CONFLICTS: Record<string, RegistrationConflictCode> = {
  error: 'RUC_TAKEN',
  'email-taken': 'EMAIL_TAKEN',
}

const DEFAULT_VALUES: RegisterFormInput = {
  ruc: '',
  businessName: '',
  tradeName: '',
  ...getInitialServiceAreaSelection(serviceAreaFixture),
  addressLine: '',
  whatsappPhone: '',
  ownerFullName: '',
  ownerPhone: '',
  email: '',
  password: '',
  acceptsTerms: false,
}

class RegistrationConflictError extends Error {
  constructor(readonly code: RegistrationConflictCode) {
    super(code)
  }
}

function readPreviewConflict(): RegistrationConflictCode | null {
  if (process.env.NODE_ENV === 'production') return null
  const state = new URLSearchParams(window.location.search).get('state')
  return state ? (PREVIEW_CONFLICTS[state] ?? null) : null
}

async function simulateRegistration(request: RestaurantRegistrationRequest): Promise<RestaurantRegistrationResult> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_REQUEST_MS))
  const conflict = readPreviewConflict()
  if (conflict) throw new RegistrationConflictError(conflict)
  return { email: request.owner.email, verificationRequired: true }
}

export function useRegisterForm() {
  const router = useRouter()
  const [stepIndex, setStepIndex] = useState(0)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const pendingFocusRef = useRef<keyof RegisterFormInput | null>(null)
  const isRegisteredRef = useRef(false)
  const form = useForm<RegisterFormInput, unknown, RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  })
  const currentStep = REGISTER_STEPS[stepIndex] ?? 'restaurant'
  const isLastStep = stepIndex === REGISTER_STEPS.length - 1
  const isSubmitting = form.formState.isSubmitting || isRedirecting

  useEffect(() => {
    const field = pendingFocusRef.current
    if (!field || isSubmitting) return
    pendingFocusRef.current = null
    form.setFocus(field)
  }, [stepIndex, isSubmitting, form])

  useEffect(
    () => () => {
      if (!isRegisteredRef.current) return
      isRegisteredRef.current = false
      form.reset(DEFAULT_VALUES)
      setStepIndex(0)
      setIsRedirecting(false)
    },
    [form],
  )

  async function goToNextStep() {
    const isStepValid = await form.trigger([...REGISTER_STEP_FIELDS[currentStep]], { shouldFocus: true })
    if (isStepValid) setStepIndex((index) => Math.min(index + 1, REGISTER_STEPS.length - 1))
  }

  function goToPreviousStep() {
    setStepIndex((index) => Math.max(index - 1, 0))
  }

  function showConflict(code: RegistrationConflictCode) {
    const field = REGISTRATION_CONFLICT_FIELD[code]
    pendingFocusRef.current = field
    form.setError(field, { type: 'server', message: CONFLICT_MESSAGES[code] })
    setStepIndex(REGISTER_STEPS.indexOf(getStepOfField(field)))
  }

  async function registerRestaurant(values: RegisterFormValues) {
    try {
      const result = await simulateRegistration(toRestaurantRegistrationRequest(values))
      isRegisteredRef.current = true
      setIsRedirecting(true)
      router.replace(buildVerifyEmailPath(result.email))
    } catch (error) {
      if (error instanceof RegistrationConflictError) showConflict(error.code)
      else throw error
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (isLastStep) return form.handleSubmit(registerRestaurant)(event)
    event.preventDefault()
    return goToNextStep()
  }

  return {
    form,
    stepIndex,
    currentStep,
    isLastStep,
    isSubmitting,
    onSubmit,
    goToPreviousStep,
  }
}
