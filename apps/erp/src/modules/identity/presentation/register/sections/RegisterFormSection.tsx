'use client'

import type { ComponentType } from 'react'
import Link from 'next/link'
import { FormProvider } from 'react-hook-form'
import { ArrowLeft, ArrowRight, LoaderCircle } from 'lucide-react'
import type { RegisterStepId } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { AccountStepFields } from '@/modules/identity/presentation/register/components/AccountStepFields'
import { RestaurantStepFields } from '@/modules/identity/presentation/register/components/RestaurantStepFields'
import { useRegisterForm } from '@/modules/identity/presentation/register/hooks/useRegisterForm'
import { RegistrationStepper } from '@/modules/identity/presentation/shared/components/RegistrationStepper'

const STEP_CONTENT: Record<RegisterStepId, { title: string; description: string; Fields: ComponentType }> = {
  restaurant: {
    title: 'Tu restaurante',
    description: 'Los datos de tu negocio y dónde encontrarlo.',
    Fields: RestaurantStepFields,
  },
  account: {
    title: 'Tu cuenta',
    description: 'Serás el dueño de la cuenta del restaurante en MITAY.',
    Fields: AccountStepFields,
  },
}

export function RegisterFormSection() {
  const { form, stepIndex, currentStep, isLastStep, isSubmitting, onSubmit, goToPreviousStep } = useRegisterForm()
  const { title, description, Fields } = STEP_CONTENT[currentStep]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Registra tu restaurante</h1>
        <p className="text-muted-foreground">Es gratis y sin comisiones. Te tomará unos 3 minutos.</p>
      </div>
      <RegistrationStepper currentIndex={stepIndex} />
      <FormProvider {...form}>
        <form noValidate onSubmit={onSubmit} aria-labelledby="register-step-title" className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 id="register-step-title" className="text-lg font-bold">
              {title}
            </h2>
            <p className="text-muted-foreground text-sm">{description}</p>
          </div>
          <fieldset disabled={isSubmitting} className="contents">
            <Fields key={currentStep} />
          </fieldset>
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            {stepIndex > 0 && (
              <Button type="button" variant="outline" color="neutral" size="lg" disabled={isSubmitting} onClick={goToPreviousStep}>
                <ArrowLeft aria-hidden />
                Atrás
              </Button>
            )}
            <Button type="submit" size="lg" disabled={isSubmitting} className="group flex-1">
              {isSubmitting ? (
                <>
                  <LoaderCircle aria-hidden className="animate-spin" />
                  Creando tu restaurante…
                </>
              ) : (
                <>
                  {isLastStep ? 'Crear mi restaurante' : 'Continuar'}
                  <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </>
              )}
            </Button>
          </div>
        </form>
      </FormProvider>
      <p className="text-muted-foreground text-center text-sm">
        ¿Ya tienes una cuenta?{' '}
        <Link
          href="/login"
          className="text-primary rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
        >
          Ingresa
        </Link>
      </p>
    </div>
  )
}
