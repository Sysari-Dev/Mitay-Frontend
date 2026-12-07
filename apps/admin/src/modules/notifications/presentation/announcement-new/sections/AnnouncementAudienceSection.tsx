'use client'

import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Store, UsersRound } from 'lucide-react'
import type { AnnouncementFormInput } from '@mitay/core/notifications'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Select } from '@mitay/ui/atoms/select'
import { FormField } from '@mitay/ui/molecules/form-field'
import { ChoiceCards } from '@/modules/notifications/presentation/announcement-new/components/ChoiceCards'
import type { RecipientRestaurant } from '@/modules/notifications/presentation/shared/fixtures/announcementsFixture'

type AnnouncementAudienceSectionProps = {
  restaurants: RecipientRestaurant[]
}

export function AnnouncementAudienceSection({ restaurants }: AnnouncementAudienceSectionProps) {
  const { control, formState } = useFormContext<AnnouncementFormInput>()
  const audience = useWatch({ control, name: 'audience' })
  const restaurantOptions = restaurants.map((restaurant) => ({
    value: restaurant.id,
    label: restaurant.name,
    description: restaurant.isSuspended ? 'Suspendido' : undefined,
  }))
  return (
    <Card>
      <CardHeader>
        <CardTitle>Para quién</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <Controller
          control={control}
          name="audience"
          render={({ field }) => (
            <ChoiceCards
              legend="Destinatarios"
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              options={[
                {
                  value: 'all',
                  label: 'Todos los restaurantes',
                  description: `Aviso masivo · ${restaurants.length} restaurantes`,
                  icon: UsersRound,
                },
                {
                  value: 'restaurant',
                  label: 'Un restaurante',
                  description: 'Consejos o temas de su cuenta',
                  icon: Store,
                },
              ]}
            />
          )}
        />
        {audience === 'restaurant' && (
          <FormField label="Restaurante" error={formState.errors.restaurantId?.message}>
            {(fieldControl) => (
              <Controller
                control={control}
                name="restaurantId"
                render={({ field }) => (
                  <Select
                    {...fieldControl}
                    ref={field.ref}
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    onBlur={field.onBlur}
                    options={restaurantOptions}
                    placeholder="Elige el restaurante"
                  />
                )}
              />
            )}
          </FormField>
        )}
      </CardContent>
    </Card>
  )
}
