'use client'

import Link from 'next/link'
import { ArrowRight, CircleAlert, LoaderCircle } from 'lucide-react'
import { PASSWORD_MAX_LENGTH } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { Input } from '@mitay/ui/atoms/input'
import { FormField } from '@mitay/ui/molecules/form-field'
import { PasswordInput } from '@mitay/ui/molecules/password-input'
import { GoogleIcon } from '@/modules/identity/presentation/login/components/GoogleIcon'
import { useLoginForm } from '@/modules/identity/presentation/login/hooks/useLoginForm'

export function LoginFormSection() {
  const { form, onSubmit, continueWithGoogle, pendingAction, serverError } = useLoginForm()
  const { register, formState } = form
  const isBusy = pendingAction !== null

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Ingresa a tu panel</h1>
        <p className="text-muted-foreground">Gestiona tu carta, tus horarios y tus campañas desde un solo lugar.</p>
      </div>
      <form noValidate onSubmit={onSubmit} aria-label="Ingresar al panel" className="flex flex-col gap-5">
        {serverError && (
          <div
            role="alert"
            className="border-destructive/30 bg-destructive/10 text-destructive flex items-start gap-2.5 rounded-lg border p-3 text-sm"
          >
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            {serverError}
          </div>
        )}
        <FormField label="Correo" error={formState.errors.email?.message}>
          {(fieldControl) => (
            <Input
              {...fieldControl}
              {...register('email')}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              readOnly={isBusy}
            />
          )}
        </FormField>
        <div className="flex flex-col gap-2">
          <FormField label="Contraseña" error={formState.errors.password?.message}>
            {(fieldControl) => (
              <PasswordInput
                {...fieldControl}
                {...register('password')}
                autoComplete="current-password"
                maxLength={PASSWORD_MAX_LENGTH}
                readOnly={isBusy}
              />
            )}
          </FormField>
          <Link
            href="/forgot-password"
            className="text-primary self-end rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
        <Button type="submit" size="lg" disabled={isBusy} className="group w-full">
          {pendingAction === 'password' ? (
            <>
              <LoaderCircle aria-hidden className="animate-spin" />
              Ingresando…
            </>
          ) : (
            <>
              Ingresar
              <ArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </>
          )}
        </Button>
      </form>
      <div className="text-muted-foreground flex items-center gap-3 text-xs">
        <span aria-hidden className="bg-border h-px flex-1" />o<span aria-hidden className="bg-border h-px flex-1" />
      </div>
      <Button variant="outline" color="neutral" size="lg" disabled={isBusy} onClick={continueWithGoogle} className="w-full">
        {pendingAction === 'google' ? <LoaderCircle aria-hidden className="animate-spin" /> : <GoogleIcon className="size-5" />}
        {pendingAction === 'google' ? 'Conectando con Google…' : 'Continuar con Google'}
      </Button>
      <p className="text-muted-foreground text-center text-sm">
        ¿Tu restaurante aún no está en MITAY?{' '}
        <Link
          href="/register"
          className="text-primary rounded-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
        >
          Regístralo gratis
        </Link>
      </p>
    </div>
  )
}
