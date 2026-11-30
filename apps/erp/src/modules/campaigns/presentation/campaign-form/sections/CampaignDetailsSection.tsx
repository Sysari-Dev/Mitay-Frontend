'use client'

import { useFormContext, useWatch } from 'react-hook-form'
import {
  CAMPAIGN_DESCRIPTION_MAX_LENGTH,
  CAMPAIGN_TITLE_MAX_LENGTH,
  type CampaignFormInput,
} from '@mitay/core/campaigns'
import { Card } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { Textarea } from '@mitay/ui/atoms/textarea'
import { FormField } from '@mitay/ui/molecules/form-field'

function CampaignDetailsFields() {
  const { control, register, formState } = useFormContext<CampaignFormInput>()
  const [title, description] = useWatch({ control, name: ['title', 'description'] })
  return (
    <div className="flex flex-col gap-5">
      <FormField
        label="Título del evento"
        error={formState.errors.title?.message}
        counter={`${title.length}/${CAMPAIGN_TITLE_MAX_LENGTH}`}
      >
        {(fieldControl) => (
          <Input
            {...fieldControl}
            {...register('title')}
            maxLength={CAMPAIGN_TITLE_MAX_LENGTH}
            placeholder="Ej. 2x1 en chicha morada"
            autoComplete="off"
          />
        )}
      </FormField>
      <FormField
        label="Descripción"
        isOptional
        error={formState.errors.description?.message}
        counter={`${description.length}/${CAMPAIGN_DESCRIPTION_MAX_LENGTH}`}
      >
        {(fieldControl) => (
          <Textarea
            {...fieldControl}
            {...register('description')}
            maxLength={CAMPAIGN_DESCRIPTION_MAX_LENGTH}
            placeholder="Ej. Pide una jarra y llévate otra gratis, de lunes a jueves."
          />
        )}
      </FormField>
    </div>
  )
}

export function CampaignDetailsSection({ isLoading = false }: { isLoading?: boolean }) {
  return (
    <Card className="p-5 sm:p-6">
      {isLoading ? (
        <div className="flex flex-col gap-5">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : (
        <CampaignDetailsFields />
      )}
    </Card>
  )
}
