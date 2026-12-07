'use client'

import { Controller, useFormContext, useWatch } from 'react-hook-form'
import {
  getDistrictOptions,
  getProvinceOptions,
  getRegionOptions,
  selectProvince,
  selectRegion,
  type ServiceArea,
  type ServiceAreaSelection,
} from '@mitay/core/shared-kernel'
import { Select, type SelectOption } from '@mitay/ui/atoms/select'
import { FormField } from '@mitay/ui/molecules/form-field'
import { cn } from '@mitay/ui/lib/utils'

type ServiceAreaFieldsProps = {
  area: ServiceArea
  className?: string
}

const SELECTION_FIELDS = ['regionId', 'provinceId', 'districtId'] as const

const toSelectOptions = (items: { id: string; name: string }[]): SelectOption[] =>
  items.map((item) => ({ value: item.id, label: item.name }))

export function ServiceAreaFields({ area, className }: ServiceAreaFieldsProps) {
  const { control, setValue, formState } = useFormContext<ServiceAreaSelection>()
  const { errors } = formState
  const [regionId, provinceId] = useWatch<ServiceAreaSelection, ['regionId', 'provinceId']>({
    control,
    name: ['regionId', 'provinceId'],
  })
  const applySelection = (selection: ServiceAreaSelection) => {
    for (const field of SELECTION_FIELDS) {
      setValue(field, selection[field], { shouldDirty: true, shouldValidate: Boolean(errors[field]) })
    }
  }
  const regionOptions = toSelectOptions(getRegionOptions(area))
  const provinceOptions = toSelectOptions(getProvinceOptions(area, regionId))
  const districtOptions = toSelectOptions(getDistrictOptions(area, provinceId))
  return (
    <div className={cn('grid gap-5 sm:grid-cols-2', className)}>
      <FormField label="Región" error={errors.regionId?.message}>
        {(fieldControl) => (
          <Controller
            control={control}
            name="regionId"
            render={({ field }) => (
              <Select
                {...fieldControl}
                ref={field.ref}
                name={field.name}
                value={field.value}
                onValueChange={(value) => applySelection(selectRegion(area, value))}
                onBlur={field.onBlur}
                disabled={field.disabled}
                options={regionOptions}
                placeholder="Elige tu región"
              />
            )}
          />
        )}
      </FormField>
      <FormField label="Provincia" error={errors.provinceId?.message}>
        {(fieldControl) => (
          <Controller
            control={control}
            name="provinceId"
            render={({ field }) => (
              <Select
                {...fieldControl}
                ref={field.ref}
                name={field.name}
                value={field.value}
                onValueChange={(value) => applySelection(selectProvince(area, regionId, value))}
                onBlur={field.onBlur}
                disabled={field.disabled || !regionId}
                options={provinceOptions}
                placeholder={regionId ? 'Elige tu provincia' : 'Primero elige la región'}
              />
            )}
          />
        )}
      </FormField>
      <FormField
        label="Distrito"
        hint="Solo aparecen las zonas donde MITAY ya funciona."
        error={errors.districtId?.message}
        className="sm:col-span-2"
      >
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
                onValueChange={(value) => applySelection({ regionId, provinceId, districtId: value })}
                onBlur={field.onBlur}
                disabled={field.disabled || !provinceId}
                options={districtOptions}
                placeholder={provinceId ? 'Elige tu distrito' : 'Primero elige la provincia'}
              />
            )}
          />
        )}
      </FormField>
    </div>
  )
}
