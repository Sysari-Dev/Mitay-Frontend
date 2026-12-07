'use client'

import { useFormContext } from 'react-hook-form'
import { UBIGEO_CODE_LENGTH, ZONE_NAME_MAX_LENGTH, type ZoneFormValues, type ZoneLevel } from '@mitay/core/administration'
import { Input } from '@mitay/ui/atoms/input'
import { FormField } from '@mitay/ui/molecules/form-field'

type ZoneIdentityFieldsProps = {
  level: ZoneLevel
  parentCode: string | null
}

export function ZoneIdentityFields({ level, parentCode }: ZoneIdentityFieldsProps) {
  const { register, formState } = useFormContext<ZoneFormValues>()
  const codeLength = UBIGEO_CODE_LENGTH[level]
  const codeHint = parentCode
    ? `${codeLength} dígitos, empieza con ${parentCode}. Usa el código del INEI.`
    : `${codeLength} dígitos. Usa el código del INEI.`
  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_10rem]">
      <FormField label="Nombre" error={formState.errors.name?.message}>
        {(fieldControl) => (
          <Input {...fieldControl} {...register('name')} maxLength={ZONE_NAME_MAX_LENGTH} autoComplete="off" />
        )}
      </FormField>
      <FormField label="Código UBIGEO" hint={codeHint} error={formState.errors.ubigeoCode?.message}>
        {(fieldControl) => (
          <Input
            {...fieldControl}
            {...register('ubigeoCode')}
            inputMode="numeric"
            maxLength={codeLength}
            autoComplete="off"
            placeholder={parentCode ?? undefined}
            className="font-mono tabular-nums"
          />
        )}
      </FormField>
    </div>
  )
}
