'use client'

import { useFormContext } from 'react-hook-form'
import type { RestaurantProfileFormInput } from '@mitay/core/restaurant'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { FormField } from '@mitay/ui/molecules/form-field'
import { ServiceAreaFields } from '@/shared/components/ServiceAreaFields'
import { serviceAreaFixture } from '@/shared/fixtures/serviceAreaFixture'

export function LocationFieldsSection() {
  const { register, formState } = useFormContext<RestaurantProfileFormInput>()
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Ubicación</CardTitle>
          <CardDescription>Desde aquí se calcula hasta dónde llegan tus envíos.</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <ServiceAreaFields area={serviceAreaFixture} />
        <FormField
          label="Dirección"
          hint="Incluye una referencia para que te encuentren fácil."
          error={formState.errors.addressLine?.message}
        >
          {(control) => (
            <Input
              {...control}
              {...register('addressLine')}
              autoComplete="street-address"
              placeholder="Ej. Jr. Lima 512, frente a la Plaza de Armas"
            />
          )}
        </FormField>
      </CardContent>
    </Card>
  )
}
