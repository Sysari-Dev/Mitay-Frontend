'use client'

import { CircleAlert, LoaderCircle } from 'lucide-react'
import { PASSWORD_MAX_LENGTH } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { Input } from '@mitay/ui/atoms/input'
import { FormField } from '@mitay/ui/molecules/form-field'
import { PasswordInput } from '@mitay/ui/molecules/password-input'
import { useAdminLoginForm } from '@/modules/identity/presentation/login/hooks/useAdminLoginForm'

export function AdminLoginFormSection() {
  const { form, onSubmit, serverError, isSubmitting } = useAdminLoginForm()
  const { register, formState } = form

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Ingresar al panel de administración" className="flex flex-col gap-5">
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
            autoComplete="username"
            readOnly={isSubmitting}
          />
        )}
      </FormField>
      <FormField label="Contraseña" error={formState.errors.password?.message}>
        {(fieldControl) => (
          <PasswordInput
            {...fieldControl}
            {...register('password')}
            autoComplete="current-password"
            maxLength={PASSWORD_MAX_LENGTH}
            readOnly={isSubmitting}
          />
        )}
      </FormField>
      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-1 w-full">
        {isSubmitting && <LoaderCircle aria-hidden className="animate-spin" />}
        {isSubmitting ? 'Ingresando…' : 'Ingresar'}
      </Button>
    </form>
  )
}
