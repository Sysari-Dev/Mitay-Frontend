'use client'

import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { districtCenterSchema, type DistrictCenterFormValues, type GeoDistrict } from '@mitay/core/administration'
import type { GeoPoint } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { LocationField } from '@mitay/ui/organisms/location-field'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@mitay/ui/organisms/dialog'

function DistrictCenterForm({ district, onSave }: { district: GeoDistrict; onSave: (center: GeoPoint) => void }) {
  const form = useForm<DistrictCenterFormValues>({
    resolver: zodResolver(districtCenterSchema),
    defaultValues: { latitude: district.center.lat, longitude: district.center.lng },
    mode: 'onTouched',
  })
  const [latitude, longitude] = useWatch({ control: form.control, name: ['latitude', 'longitude'] })
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => onSave({ lat: values.latitude, lng: values.longitude }))}
      className="flex flex-col gap-5"
    >
      <LocationField
        latitude={latitude}
        longitude={longitude}
        onPointChange={(point) => {
          form.setValue('latitude', point.lat, { shouldDirty: true, shouldValidate: true })
          form.setValue('longitude', point.lng, { shouldDirty: true, shouldValidate: true })
        }}
        latitudeInput={form.register('latitude', { valueAsNumber: true })}
        longitudeInput={form.register('longitude', { valueAsNumber: true })}
        latitudeError={form.formState.errors.latitude?.message}
        longitudeError={form.formState.errors.longitude?.message}
        markerLabel={`Centro de ${district.name}`}
        mapClassName="h-64 sm:h-80"
      />
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline" color="neutral">
            Cancelar
          </Button>
        </DialogClose>
        <Button type="submit" disabled={!form.formState.isDirty}>
          Guardar centro
        </Button>
      </DialogFooter>
    </form>
  )
}

type DistrictCenterDialogProps = {
  district: GeoDistrict | null
  onOpenChange: (open: boolean) => void
  onSave: (district: GeoDistrict, center: GeoPoint) => void
}

export function DistrictCenterDialog({ district, onOpenChange, onSave }: DistrictCenterDialogProps) {
  return (
    <Dialog open={district !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Centro de {district?.name}</DialogTitle>
          <DialogDescription>
            Toca el mapa o arrastra el pin hasta la plaza principal. La app abre el mapa del distrito en este punto.
          </DialogDescription>
        </DialogHeader>
        {district && (
          <DistrictCenterForm key={district.id} district={district} onSave={(center) => onSave(district, center)} />
        )}
      </DialogContent>
    </Dialog>
  )
}
