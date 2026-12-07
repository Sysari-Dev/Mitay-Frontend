'use client'

import { useState, type ComponentProps, type ReactNode } from 'react'

import { Input } from '@mitay/ui/atoms/input'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'
import { FormField } from '@mitay/ui/molecules/form-field'
import { MapPicker, type MapPoint } from '@mitay/ui/organisms/map-picker'

const COORDINATE_STEP = 0.000001
const DEFAULT_MAP_CLASS_NAME = 'h-72 sm:h-96'

type CoordinateInputProps = Omit<ComponentProps<'input'>, 'type' | 'id'>

type LocationFieldProps = {
  latitude: number
  longitude: number
  onPointChange: (point: MapPoint) => void
  latitudeInput: CoordinateInputProps
  longitudeInput: CoordinateInputProps
  latitudeError?: string
  longitudeError?: string
  markerLabel: string
  radiusKm?: number
  mapClassName?: string
  mapOverlay?: ReactNode
}

function LocationField({
  latitude,
  longitude,
  onPointChange,
  latitudeInput,
  longitudeInput,
  latitudeError,
  longitudeError,
  markerLabel,
  radiusKm,
  mapClassName = DEFAULT_MAP_CLASS_NAME,
  mapOverlay,
}: LocationFieldProps) {
  const [lastValidPoint, setLastValidPoint] = useState<MapPoint>({ lat: latitude, lng: longitude })
  const isPointValid = Number.isFinite(latitude) && Number.isFinite(longitude)
  if (isPointValid && (lastValidPoint.lat !== latitude || lastValidPoint.lng !== longitude)) {
    setLastValidPoint({ lat: latitude, lng: longitude })
  }
  const coordinateFields = [
    { label: 'Latitud', error: latitudeError, input: latitudeInput },
    { label: 'Longitud', error: longitudeError, input: longitudeInput },
  ]
  return (
    <div data-slot="location-field" className="flex flex-col gap-4">
      <div className="relative">
        <MapPicker
          value={lastValidPoint}
          onChange={onPointChange}
          radiusKm={radiusKm}
          markerLabel={markerLabel}
          className={mapClassName}
        />
        {mapOverlay}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {coordinateFields.map((field) => (
          <FormField key={field.label} label={field.label} error={field.error}>
            {(fieldControl) => (
              <Input
                {...fieldControl}
                {...field.input}
                type="number"
                inputMode="decimal"
                step={COORDINATE_STEP}
                className="font-mono tabular-nums"
              />
            )}
          </FormField>
        ))}
      </div>
    </div>
  )
}

function LocationFieldSkeleton({ mapClassName = DEFAULT_MAP_CLASS_NAME }: { mapClassName?: string }) {
  return (
    <div aria-hidden className="flex flex-col gap-4">
      <Skeleton className={cn('w-full rounded-xl', mapClassName)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-full" />
      </div>
    </div>
  )
}

export { LocationField, LocationFieldSkeleton, type LocationFieldProps }
