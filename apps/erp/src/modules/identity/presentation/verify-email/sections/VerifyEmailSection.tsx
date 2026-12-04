'use client'

import { Controller } from 'react-hook-form'
import { ArrowRight, LoaderCircle, MailCheck } from 'lucide-react'
import { VERIFICATION_CODE_LENGTH } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { Input } from '@mitay/ui/atoms/input'
import { FormField } from '@mitay/ui/molecules/form-field'
import { useVerifyEmail } from '@/modules/identity/presentation/verify-email/hooks/useVerifyEmail'
import { RegistrationStepper, VERIFICATION_STEP_INDEX } from '@/modules/identity/presentation/shared/components/RegistrationStepper'

function formatCountdown(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

function keepDigits(value: string) {
  return value.replace(/\D/g, '').slice(0, VERIFICATION_CODE_LENGTH)
}

export function VerifyEmailSection() {
  const { form, email, onSubmit, isSubmitting, resendCode, resendStatus, secondsUntilResend } = useVerifyEmail()
  const canResend = resendStatus !== 'sending' && !isSubmitting

  return (
    <div className="flex flex-col gap-6">
      <RegistrationStepper currentIndex={VERIFICATION_STEP_INDEX} />
      <div className="flex flex-col gap-4">
        <span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-full">
          <MailCheck aria-hidden className="size-6" />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold tracking-tight">Verifica tu correo</h1>
          <p className="text-muted-foreground">
            Te enviamos un código de {VERIFICATION_CODE_LENGTH} dígitos a{' '}
            {email ? <strong className="text-foreground font-semibold wrap-break-word">{email}</strong> : 'tu correo'}. Ingrésalo para
            activar tu cuenta.
          </p>
        </div>
      </div>
      <form noValidate onSubmit={onSubmit} aria-label="Verificar correo" className="flex flex-col gap-5">
        <FormField label="Código de verificación" error={form.formState.errors.code?.message}>
          {(fieldControl) => (
            <Controller
              control={form.control}
              name="code"
              render={({ field }) => (
                <Input
                  {...fieldControl}
                  ref={field.ref}
                  name={field.name}
                  value={field.value}
                  onChange={(event) => field.onChange(keepDigits(event.target.value))}
                  onBlur={field.onBlur}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={VERIFICATION_CODE_LENGTH}
                  placeholder="000000"
                  readOnly={isSubmitting}
                  className="h-14 text-center font-mono text-2xl tracking-widest sm:text-2xl"
                />
              )}
            />
          )}
        </FormField>
        <Button type="submit" size="lg" disabled={isSubmitting} className="group w-full">
          {isSubmitting ? (
            <>
              <LoaderCircle aria-hidden className="animate-spin" />
              Verificando…
            </>
          ) : (
            <>
              Verificar y entrar
              <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </>
          )}
        </Button>
      </form>
      <div className="flex flex-col items-center gap-1 text-center text-sm">
        <p className="text-muted-foreground">¿No te llegó? Revisa tu carpeta de spam o pide uno nuevo.</p>
        {secondsUntilResend > 0 ? (
          <p className="text-muted-foreground flex min-h-11 items-center tabular-nums">
            Podrás pedir otro código en {formatCountdown(secondsUntilResend)}
          </p>
        ) : (
          <Button type="button" variant="link" disabled={!canResend} onClick={resendCode} className="min-h-11">
            {resendStatus === 'sending' ? 'Enviando…' : 'Reenviar código'}
          </Button>
        )}
        <p aria-live="polite" className="text-success min-h-5 text-sm">
          {resendStatus === 'sent' ? 'Te enviamos un código nuevo.' : ''}
        </p>
      </div>
    </div>
  )
}
