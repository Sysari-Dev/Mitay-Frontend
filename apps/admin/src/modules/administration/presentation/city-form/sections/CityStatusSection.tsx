'use client'

import { useId, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { needsDeactivationConfirmation, type CityFormValues, type ManagedCity } from '@mitay/core/administration'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Label } from '@mitay/ui/atoms/label'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { Switch } from '@mitay/ui/atoms/switch'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'

function formatRestaurantCount(count: number) {
  return count === 1 ? '1 restaurante' : `${count} restaurantes`
}

function CityStatusField({ savedCity }: { savedCity?: ManagedCity }) {
  const switchId = useId()
  const descriptionId = useId()
  const { control } = useFormContext<CityFormValues>()
  const [isConfirmingDeactivation, setIsConfirmingDeactivation] = useState(false)
  return (
    <Controller
      control={control}
      name="isActive"
      render={({ field }) => (
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor={switchId}>{field.value ? 'Ciudad activa' : 'Ciudad inactiva'}</Label>
            <p id={descriptionId} className="text-muted-foreground text-sm">
              {field.value
                ? 'Aparece en la web y los restaurantes pueden elegirla al registrarse.'
                : 'No aparece en la web ni en el registro. Actívala cuando esté lista.'}
            </p>
          </div>
          <Switch
            id={switchId}
            aria-describedby={descriptionId}
            checked={field.value}
            onCheckedChange={(nextIsActive) => {
              if (savedCity && field.value && needsDeactivationConfirmation(savedCity, nextIsActive)) {
                setIsConfirmingDeactivation(true)
                return
              }
              field.onChange(nextIsActive)
            }}
          />
          {savedCity && (
            <ConfirmDialog
              open={isConfirmingDeactivation}
              onOpenChange={setIsConfirmingDeactivation}
              title={`¿Desactivar ${savedCity.name}?`}
              description={`Tiene ${formatRestaurantCount(savedCity.restaurantCount)}. Al guardar, dejarán de aparecer en la app y en la web hasta que vuelvas a activarla.`}
              confirmLabel="Desactivar"
              onConfirm={() => field.onChange(false)}
            />
          )}
        </div>
      )}
    />
  )
}

type CityStatusSectionProps = {
  isLoading?: boolean
  savedCity?: ManagedCity
}

export function CityStatusSection({ isLoading = false, savedCity }: CityStatusSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Estado</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div aria-hidden className="flex items-center justify-between gap-4">
            <Skeleton className="h-10 w-64 max-w-full" />
            <Skeleton className="h-6 w-11 rounded-full" />
          </div>
        ) : (
          <CityStatusField savedCity={savedCity} />
        )}
      </CardContent>
    </Card>
  )
}
