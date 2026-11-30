'use client'

import { useId } from 'react'
import { useWatch } from 'react-hook-form'
import { CircleCheck, LoaderCircle } from 'lucide-react'
import { canChangePassword, PASSWORD_MAX_LENGTH, type Account } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FormField } from '@mitay/ui/molecules/form-field'
import { PasswordInput } from '@mitay/ui/molecules/password-input'
import { PasswordChecklist } from '@/modules/identity/presentation/account/components/PasswordChecklist'
import { useChangePasswordForm } from '@/modules/identity/presentation/account/hooks/useChangePasswordForm'

function ChangePasswordForm({ email }: { email: string }) {
  const checklistId = useId()
  const { form, onSubmit, wasChanged } = useChangePasswordForm()
  const { register, control, formState } = form
  const newPassword = useWatch({ control, name: 'newPassword' })
  return (
    <form noValidate onSubmit={onSubmit} aria-label="Cambiar contraseña" className="flex flex-col gap-5">
      <input type="text" name="username" autoComplete="username" value={email} hidden readOnly />
      <FormField label="Contraseña actual" error={formState.errors.currentPassword?.message}>
        {(fieldControl) => <PasswordInput {...fieldControl} {...register('currentPassword')} autoComplete="current-password" />}
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Nueva contraseña" error={formState.errors.newPassword?.message}>
          {(fieldControl) => (
            <PasswordInput
              {...fieldControl}
              {...register('newPassword')}
              aria-describedby={[fieldControl['aria-describedby'], checklistId].filter(Boolean).join(' ')}
              maxLength={PASSWORD_MAX_LENGTH}
              autoComplete="new-password"
            />
          )}
        </FormField>
        <FormField label="Repite la nueva contraseña" error={formState.errors.confirmPassword?.message}>
          {(fieldControl) => (
            <PasswordInput
              {...fieldControl}
              {...register('confirmPassword')}
              maxLength={PASSWORD_MAX_LENGTH}
              autoComplete="new-password"
            />
          )}
        </FormField>
      </div>
      <PasswordChecklist id={checklistId} password={newPassword} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={formState.isSubmitting} className="sm:self-start">
          {formState.isSubmitting && <LoaderCircle aria-hidden className="animate-spin" />}
          {formState.isSubmitting ? 'Guardando…' : 'Cambiar contraseña'}
        </Button>
        <p role="status" className="text-sm">
          {wasChanged && !formState.isDirty && (
            <span className="flex items-start gap-1.5">
              <CircleCheck aria-hidden className="text-success mt-0.5 size-4 shrink-0" />
              Contraseña actualizada. Cerramos tu sesión en los demás dispositivos.
            </span>
          )}
        </p>
      </div>
    </form>
  )
}

export function PasswordSection({ account }: { account?: Account }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contraseña</CardTitle>
      </CardHeader>
      <CardContent>
        {!account && (
          <div className="flex flex-col gap-5">
            <Skeleton className="h-11 w-full" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
          </div>
        )}
        {account && canChangePassword(account) && <ChangePasswordForm email={account.email} />}
        {account && !canChangePassword(account) && (
          <p className="text-muted-foreground text-sm">
            Ingresas con tu cuenta de Google. Tu contraseña se administra en Google.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
