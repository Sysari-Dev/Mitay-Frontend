'use client'

import { useFormContext, useWatch } from 'react-hook-form'
import { CircleAlert, LoaderCircle, LocateFixed } from 'lucide-react'
import type { RestaurantCoverageFormValues } from '@mitay/core/restaurant'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import type { MapPoint } from '@mitay/ui/organisms/map-picker'
import { LocationField, LocationFieldSkeleton } from '@mitay/ui/organisms/location-field'
import { useGeolocation } from '@/modules/restaurant/presentation/restaurant-delivery/hooks/useGeolocation'
import { restaurantProfileFixture } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'

function LocationMapFields() {
  const { control, register, setValue, formState } = useFormContext<RestaurantCoverageFormValues>()
  const [latitude, longitude, radiusKm] = useWatch<
    RestaurantCoverageFormValues,
    ['latitude', 'longitude', 'maxDeliveryRadiusKm']
  >({ control, name: ['latitude', 'longitude', 'maxDeliveryRadiusKm'] })
  const { isLocating, error, locate } = useGeolocation()

  function movePin(point: MapPoint) {
    setValue('latitude', point.lat, { shouldDirty: true, shouldValidate: true })
    setValue('longitude', point.lng, { shouldDirty: true, shouldValidate: true })
  }

  return (
    <div className="flex flex-col gap-4">
      <LocationField
        latitude={latitude}
        longitude={longitude}
        onPointChange={movePin}
        radiusKm={radiusKm}
        markerLabel={`Ubicación de ${restaurantProfileFixture.tradeName}`}
        latitudeInput={register('latitude', { valueAsNumber: true })}
        longitudeInput={register('longitude', { valueAsNumber: true })}
        latitudeError={formState.errors.latitude?.message}
        longitudeError={formState.errors.longitude?.message}
        mapOverlay={
          <Button
            variant="outline"
            color="neutral"
            size="sm"
            disabled={isLocating}
            onClick={() => locate(movePin)}
            className="bg-background absolute top-3 right-3 z-10 shadow-md"
          >
            {isLocating ? <LoaderCircle aria-hidden className="animate-spin" /> : <LocateFixed aria-hidden />}
            {isLocating ? 'Ubicando…' : 'Usar mi ubicación'}
          </Button>
        }
      />
      {error && (
        <p role="alert" className="text-destructive flex items-center gap-1.5 text-xs">
          <CircleAlert aria-hidden className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

export function LocationMapSection({ isLoading = false }: { isLoading?: boolean }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Ubicación del local</CardTitle>
          <CardDescription>Arrastra el pin o toca el mapa sobre la puerta de tu local.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>{isLoading ? <LocationFieldSkeleton /> : <LocationMapFields />}</CardContent>
    </Card>
  )
}
