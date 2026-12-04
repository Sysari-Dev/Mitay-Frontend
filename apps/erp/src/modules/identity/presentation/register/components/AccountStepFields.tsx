'use client'

import { useId, useState } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { CircleAlert } from 'lucide-react'
import { PASSWORD_MAX_LENGTH, type RegisterFormInput } from '@mitay/core/identity'
import { Checkbox } from '@mitay/ui/atoms/checkbox'
import { Input } from '@mitay/ui/atoms/input'
import { FormField } from '@mitay/ui/molecules/form-field'
import { PasswordInput } from '@mitay/ui/molecules/password-input'
import { PasswordChecklist } from '@/modules/identity/presentation/shared/components/PasswordChecklist'
import { WEB_URL } from '@/shared/config/webUrl'

const legalLinkClassName =
  'text-primary rounded-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none'

export function AccountStepFields() {
  const sameNumberId = useId()
  const checklistId = useId()
  const termsId = useId()
  const termsErrorId = useId()
  const { register, control, formState, getValues, setValue } = useFormContext<RegisterFormInput>()
  const password = useWatch({ control, name: 'password' })
  const [usesOrdersNumber, setUsesOrdersNumber] = useState(() => {
    const { ownerPhone, whatsappPhone } = getValues()
    return ownerPhone !== '' && ownerPhone === whatsappPhone
  })
  const { errors } = formState

  function toggleOrdersNumber(checked: boolean) {
    setUsesOrdersNumber(checked)
    if (checked) setValue('ownerPhone', getValues('whatsappPhone'), { shouldValidate: true })
  }

  return (
    <div className="flex flex-col gap-5">
      <FormField label="Nombres y apellidos" error={errors.ownerFullName?.message}>
        {(fieldControl) => (
          <Input {...fieldControl} {...register('ownerFullName')} autoComplete="name" placeholder="Rosa Quispe Huamán" />
        )}
      </FormField>
      <div className="flex flex-col gap-3">
        <FormField label="Tu celular" hint="Lo usaremos solo para ayudarte con tu cuenta." error={errors.ownerPhone?.message}>
          {(fieldControl) => (
            <Input
              {...fieldControl}
              {...register('ownerPhone')}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="987 654 321"
              readOnly={usesOrdersNumber}
            />
          )}
        </FormField>
        <label htmlFor={sameNumberId} className="flex cursor-pointer items-center gap-3 text-sm">
          <Checkbox id={sameNumberId} checked={usesOrdersNumber} onCheckedChange={(checked) => toggleOrdersNumber(checked === true)} />
          Es el mismo número del WhatsApp de pedidos
        </label>
      </div>
      <FormField label="Correo" hint="Te enviaremos un código para verificarlo." error={errors.email?.message}>
        {(fieldControl) => (
          <Input
            {...fieldControl}
            {...register('email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="tucorreo@ejemplo.com"
          />
        )}
      </FormField>
      <div className="flex flex-col gap-2">
        <FormField label="Contraseña" error={errors.password?.message}>
          {(fieldControl) => (
            <PasswordInput
              {...fieldControl}
              {...register('password')}
              aria-describedby={[fieldControl['aria-describedby'], checklistId].filter(Boolean).join(' ')}
              autoComplete="new-password"
              maxLength={PASSWORD_MAX_LENGTH}
            />
          )}
        </FormField>
        <PasswordChecklist id={checklistId} password={password} />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-3">
          <Controller
            control={control}
            name="acceptsTerms"
            render={({ field }) => (
              <Checkbox
                id={termsId}
                ref={field.ref}
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                aria-invalid={errors.acceptsTerms ? true : undefined}
                aria-describedby={errors.acceptsTerms ? termsErrorId : undefined}
                className="mt-0.5"
              />
            )}
          />
          <label htmlFor={termsId} className="text-muted-foreground cursor-pointer text-sm leading-relaxed">
            Acepto los{' '}
            <a href={`${WEB_URL}/terminos`} target="_blank" rel="noopener noreferrer" className={legalLinkClassName}>
              términos y condiciones
            </a>{' '}
            y la{' '}
            <a href={`${WEB_URL}/privacidad`} target="_blank" rel="noopener noreferrer" className={legalLinkClassName}>
              política de privacidad
            </a>
            .
          </label>
        </div>
        {errors.acceptsTerms?.message && (
          <p id={termsErrorId} className="text-destructive flex items-start gap-1.5 text-xs">
            <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
            {errors.acceptsTerms.message}
          </p>
        )}
      </div>
    </div>
  )
}
