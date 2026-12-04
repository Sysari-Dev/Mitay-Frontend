'use client'

import { Controller, useFormContext } from 'react-hook-form'
import type { RegisterFormInput } from '@mitay/core/identity'
import { Input } from '@mitay/ui/atoms/input'
import { Select } from '@mitay/ui/atoms/select'
import { FormField } from '@mitay/ui/molecules/form-field'
import { abancayDistrictsFixture } from '@/shared/fixtures/districtOptionsFixture'

const districtOptions = abancayDistrictsFixture.map((district) => ({ value: district.id, label: district.name }))

export function RestaurantStepFields() {
  const { register, control, formState } = useFormContext<RegisterFormInput>()
  const { errors } = formState

  return (
    <div className="flex flex-col gap-5">
      <FormField
        label="RUC"
        hint="11 dígitos. Empieza con 10 si eres persona natural o con 20 si es una empresa."
        error={errors.ruc?.message}
      >
        {(fieldControl) => (
          <Input {...fieldControl} {...register('ruc')} inputMode="numeric" autoComplete="off" maxLength={11} placeholder="20601234565" />
        )}
      </FormField>
      <FormField label="Razón social" hint="El nombre legal, tal como figura en tu RUC." error={errors.businessName?.message}>
        {(fieldControl) => (
          <Input {...fieldControl} {...register('businessName')} autoComplete="organization" placeholder="Inversiones Doña Juana S.A.C." />
        )}
      </FormField>
      <FormField label="Nombre de tu restaurante" hint="Es el nombre que verán tus clientes." error={errors.tradeName?.message}>
        {(fieldControl) => <Input {...fieldControl} {...register('tradeName')} autoComplete="off" placeholder="Picantería Doña Juana" />}
      </FormField>
      <FormField label="Distrito" hint="Por ahora MITAY funciona en la provincia de Abancay." error={errors.districtId?.message}>
        {(fieldControl) => (
          <Controller
            control={control}
            name="districtId"
            render={({ field }) => (
              <Select
                {...fieldControl}
                ref={field.ref}
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                options={districtOptions}
                placeholder="Elige tu distrito"
              />
            )}
          />
        )}
      </FormField>
      <FormField label="Dirección" hint="Incluye una referencia para que te encuentren fácil." error={errors.addressLine?.message}>
        {(fieldControl) => (
          <Input
            {...fieldControl}
            {...register('addressLine')}
            autoComplete="street-address"
            placeholder="Jr. Arequipa 123, frente al mercado"
          />
        )}
      </FormField>
      <FormField label="WhatsApp de pedidos" hint="Aquí llegarán los pedidos de tus clientes." error={errors.whatsappPhone?.message}>
        {(fieldControl) => (
          <Input {...fieldControl} {...register('whatsappPhone')} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="987 654 321" />
        )}
      </FormField>
    </div>
  )
}
