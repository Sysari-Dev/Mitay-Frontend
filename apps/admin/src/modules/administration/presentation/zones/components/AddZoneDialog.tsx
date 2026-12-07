'use client'

import { useMemo } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  createDistrictFormSchema,
  createZoneFormSchema,
  getTakenUbigeoCodes,
  type DistrictFormValues,
  type GeoZones,
  type ZoneFormValues,
} from '@mitay/core/administration'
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
import { ZoneIdentityFields } from '@/modules/administration/presentation/zones/components/ZoneIdentityFields'
import type { AddZoneTarget, ZoneParent } from '@/modules/administration/presentation/zones/hooks/useZones'
import { zoneLevelLabels } from '@/modules/administration/presentation/zones/zoneCopy'

const DIALOG_MAP_CLASS_NAME = 'h-56 sm:h-64'

function DialogActions({ label }: { label: string }) {
  return (
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline" color="neutral">
          Cancelar
        </Button>
      </DialogClose>
      <Button type="submit">{label}</Button>
    </DialogFooter>
  )
}

type ZoneFormProps = {
  target: AddZoneTarget
  takenCodes: string[]
  onSubmit: (values: ZoneFormValues) => void
}

function ZoneForm({ target, takenCodes, onSubmit }: ZoneFormProps) {
  const parentCode = target.parent?.ubigeoCode ?? null
  const schema = useMemo(() => createZoneFormSchema(target.level, parentCode, takenCodes), [target.level, parentCode, takenCodes])
  const form = useForm<ZoneFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', ubigeoCode: parentCode ?? '' },
    mode: 'onTouched',
  })
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <ZoneIdentityFields level={target.level} parentCode={parentCode} />
        <DialogActions label={`Agregar ${zoneLevelLabels[target.level].toLowerCase()}`} />
      </form>
    </FormProvider>
  )
}

type DistrictFormProps = {
  parent: ZoneParent
  fallbackCenter: GeoPoint
  takenCodes: string[]
  onSubmit: (values: DistrictFormValues) => void
}

function DistrictForm({ parent, fallbackCenter, takenCodes, onSubmit }: DistrictFormProps) {
  const schema = useMemo(() => createDistrictFormSchema(parent.ubigeoCode, takenCodes), [parent.ubigeoCode, takenCodes])
  const center = parent.center ?? fallbackCenter
  const form = useForm<DistrictFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', ubigeoCode: parent.ubigeoCode, latitude: center.lat, longitude: center.lng },
    mode: 'onTouched',
  })
  const [name, latitude, longitude] = useWatch({ control: form.control, name: ['name', 'latitude', 'longitude'] })
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <ZoneIdentityFields level="district" parentCode={parent.ubigeoCode} />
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
          markerLabel={`Centro de ${name.trim() || 'el distrito'}`}
          mapClassName={DIALOG_MAP_CLASS_NAME}
        />
        <DialogActions label="Agregar distrito" />
      </form>
    </FormProvider>
  )
}

type AddZoneDialogProps = {
  target: AddZoneTarget | null
  zones: GeoZones
  fallbackCenter: GeoPoint
  onOpenChange: (open: boolean) => void
  onAdd: (target: AddZoneTarget, values: ZoneFormValues | DistrictFormValues) => void
}

export function AddZoneDialog({ target, zones, fallbackCenter, onOpenChange, onAdd }: AddZoneDialogProps) {
  const level = target?.level ?? 'region'
  const takenCodes = useMemo(() => getTakenUbigeoCodes(zones, level), [zones, level])
  const levelLabel = zoneLevelLabels[level].toLowerCase()
  return (
    <Dialog open={target !== null} onOpenChange={onOpenChange}>
      <DialogContent className={level === 'district' ? 'max-w-2xl' : undefined}>
        <DialogHeader>
          <DialogTitle>
            {target?.parent ? `Agregar ${levelLabel} en ${target.parent.name}` : `Agregar ${levelLabel}`}
          </DialogTitle>
          <DialogDescription>
            Se agrega inactiva. Actívala cuando quieras que aparezca en la app.
          </DialogDescription>
        </DialogHeader>
        {target && target.level === 'district' && target.parent ? (
          <DistrictForm
            key={target.parent.id}
            parent={target.parent}
            fallbackCenter={fallbackCenter}
            takenCodes={takenCodes}
            onSubmit={(values) => onAdd(target, values)}
          />
        ) : (
          target && (
            <ZoneForm
              key={`${target.level}-${target.parent?.id ?? 'root'}`}
              target={target}
              takenCodes={takenCodes}
              onSubmit={(values) => onAdd(target, values)}
            />
          )
        )}
      </DialogContent>
    </Dialog>
  )
}
