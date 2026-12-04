'use client'

import { useId } from 'react'
import { useWatch } from 'react-hook-form'
import { CircleCheck, LoaderCircle } from 'lucide-react'
import { PASSWORD_MAX_LENGTH } from '@mitay/core/identity'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { FormField } from '@mitay/ui/molecules/form-field'
import { PasswordInput } from '@mitay/ui/molecules/password-input'
import { PasswordChecklist } from '@/modules/identity/presentation/account/components/PasswordChecklist'
import { useChangePasswordForm } from '@/modules/identity/presentation/account/hooks/useChangePasswordForm'

export function PasswordSection({ email }: { email: string }) {
  const checklistId = useId()
  const { form, onSubmit, wasChanged } = useChangePasswordForm()
  const { register, control, formState } = form
  const newPassword = useWatch({ control, name: 'newPassword' })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contraseña</CardTitle>
      </CardHeader>
      <CardContent>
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
      </CardContent>
    </Card>
  )
}
