'use client'

import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { CITY_NAME_MAX_LENGTH, type CityFormValues } from '@mitay/core/administration'
import { CITY_SLUG_MAX_LENGTH, toCitySlug } from '@mitay/core/shared-kernel'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FormField } from '@mitay/ui/molecules/form-field'
import { WEB_URL } from '@/shared/config/webUrl'

const webHost = `${new URL(WEB_URL).host}/`

type CityDetailsFieldsProps = {
  isEditing: boolean
  isPublished: boolean
}

function CityDetailsFields({ isEditing, isPublished }: CityDetailsFieldsProps) {
  const { register, setValue, getFieldState, formState } = useFormContext<CityFormValues>()
  const [isSlugCustomized, setIsSlugCustomized] = useState(isEditing)
  const nameField = register('name', {
    onChange: (event: { target: { value: string } }) => {
      if (isSlugCustomized) return
      setValue('slug', toCitySlug(event.target.value), {
        shouldDirty: true,
        shouldValidate: getFieldState('slug').isTouched,
      })
    },
  })
  const slugField = register('slug', { onChange: () => setIsSlugCustomized(true) })
  const slugHint = isPublished
    ? 'Ojo: cambiarla rompe los enlaces ya compartidos y lo que Google ya indexó.'
    : 'Se usa en la web, por ejemplo en …/abancay/restaurantes. Se genera con el nombre.'
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <FormField label="Nombre" error={formState.errors.name?.message}>
        {(fieldControl) => (
          <Input {...fieldControl} {...nameField} maxLength={CITY_NAME_MAX_LENGTH} autoComplete="off" placeholder="Ej.: Andahuaylas" />
        )}
      </FormField>
      <FormField label="Dirección web" hint={slugHint} error={formState.errors.slug?.message}>
        {(fieldControl) => (
          <Input
            {...fieldControl}
            {...slugField}
            startAddon={webHost}
            maxLength={CITY_SLUG_MAX_LENGTH}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="font-mono"
          />
        )}
      </FormField>
    </div>
  )
}

type CityDetailsSectionProps = {
  isLoading?: boolean
  isEditing?: boolean
  isPublished?: boolean
}

export function CityDetailsSection({ isLoading = false, isEditing = false, isPublished = false }: CityDetailsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Datos de la ciudad</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div aria-hidden className="grid gap-5 sm:grid-cols-2">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        ) : (
          <CityDetailsFields isEditing={isEditing} isPublished={isPublished} />
        )}
      </CardContent>
    </Card>
  )
}
