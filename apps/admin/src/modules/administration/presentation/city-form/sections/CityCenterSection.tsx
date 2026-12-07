'use client'

import { useState } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import type { CityFormValues } from '@mitay/core/administration'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FormField } from '@mitay/ui/molecules/form-field'
import { MapPicker, type MapPoint } from '@mitay/ui/organisms/map-picker'

const MAP_HEIGHT_CLASS_NAME = 'h-72 sm:h-96'
const COORDINATE_STEP = 0.000001

function CityCenterFields() {
  const { control, register, setValue, formState } = useFormContext<CityFormValues>()
  const [name, latitude, longitude] = useWatch<CityFormValues, ['name', 'latitude', 'longitude']>({
    control,
    name: ['name', 'latitude', 'longitude'],
  })
  const [lastValidPoint, setLastValidPoint] = useState<MapPoint>({ lat: latitude, lng: longitude })
  const isPointValid = Number.isFinite(latitude) && Number.isFinite(longitude)
  if (isPointValid && (lastValidPoint.lat !== latitude || lastValidPoint.lng !== longitude)) {
    setLastValidPoint({ lat: latitude, lng: longitude })
  }

  function movePin(point: MapPoint) {
    setValue('latitude', point.lat, { shouldDirty: true, shouldValidate: true })
    setValue('longitude', point.lng, { shouldDirty: true, shouldValidate: true })
  }

  return (
    <div className="flex flex-col gap-4">
      <MapPicker
        value={lastValidPoint}
        onChange={movePin}
        markerLabel={`Centro de ${name.trim() || 'la ciudad'}`}
        className={MAP_HEIGHT_CLASS_NAME}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Latitud" error={formState.errors.latitude?.message}>
          {(fieldControl) => (
            <Input
              {...fieldControl}
              {...register('latitude', { valueAsNumber: true })}
              type="number"
              inputMode="decimal"
              step={COORDINATE_STEP}
              className="font-mono tabular-nums"
            />
          )}
        </FormField>
        <FormField label="Longitud" error={formState.errors.longitude?.message}>
          {(fieldControl) => (
            <Input
              {...fieldControl}
              {...register('longitude', { valueAsNumber: true })}
              type="number"
              inputMode="decimal"
              step={COORDINATE_STEP}
              className="font-mono tabular-nums"
            />
          )}
        </FormField>
      </div>
    </div>
  )
}

export function CityCenterSection({ isLoading = false }: { isLoading?: boolean }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Centro del mapa</CardTitle>
          <CardDescription>
            Toca el mapa o arrastra el pin hasta la plaza principal. Desde aquí se abre el mapa de la ciudad en la app y en la web.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div aria-hidden className="flex flex-col gap-4">
            <Skeleton className={`${MAP_HEIGHT_CLASS_NAME} w-full rounded-xl`} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Skeleton className="h-11 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
          </div>
        ) : (
          <CityCenterFields />
        )}
      </CardContent>
    </Card>
  )
}
