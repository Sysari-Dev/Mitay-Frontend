'use client'

import { useFormContext, useWatch } from 'react-hook-form'
import { CalendarClock } from 'lucide-react'
import {
  getCampaignDatePresets,
  getCampaignDurationDays,
  getCampaignStatus,
  type CampaignFormInput,
} from '@mitay/core/campaigns'
import { isDateKey, type DateKey } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { Card } from '@mitay/ui/atoms/card'
import { Input } from '@mitay/ui/atoms/input'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FormField } from '@mitay/ui/molecules/form-field'
import {
  campaignDatePresetLabels,
  formatDayCount,
  formatLongDateKey,
} from '@/modules/campaigns/presentation/shared/campaignCopy'

function describeSchedule(startsOn: DateKey, endsOn: DateKey, today: DateKey): string | null {
  if (!isDateKey(startsOn) || !isDateKey(endsOn) || endsOn < startsOn || endsOn < today) return null
  const days = formatDayCount(getCampaignDurationDays({ startsOn, endsOn }))
  const end = formatLongDateKey(endsOn)
  if (getCampaignStatus({ startsOn, endsOn }, today) === 'active') {
    return `Se verá desde hoy hasta el ${end} (${days}) y se ocultará sola al terminar ese día.`
  }
  return `Se publicará sola el ${formatLongDateKey(startsOn)} y se ocultará después del ${end} (${days}).`
}

function CampaignDatesFields({ today }: { today: DateKey }) {
  const { control, register, formState, setValue, trigger } = useFormContext<CampaignFormInput>()
  const [startsOn, endsOn] = useWatch({ control, name: ['startsOn', 'endsOn'] })
  const presets = getCampaignDatePresets(today)
  const summary = describeSchedule(startsOn, endsOn, today)
  return (
    <div className="flex flex-col gap-5">
      <div role="group" aria-label="Duraciones rápidas" className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const isSelected = preset.startsOn === startsOn && preset.endsOn === endsOn
          return (
            <Button
              key={preset.id}
              variant="outline"
              color="neutral"
              size="sm"
              aria-pressed={isSelected}
              onClick={() => {
                setValue('startsOn', preset.startsOn, { shouldDirty: true })
                setValue('endsOn', preset.endsOn, { shouldDirty: true })
                void trigger(['startsOn', 'endsOn'])
              }}
              className={isSelected ? 'border-foreground bg-foreground text-background hover:bg-foreground/90' : undefined}
            >
              {campaignDatePresetLabels[preset.id]}
            </Button>
          )
        })}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Empieza" error={formState.errors.startsOn?.message}>
          {(fieldControl) => <Input {...fieldControl} {...register('startsOn')} type="date" />}
        </FormField>
        <FormField label="Termina" error={formState.errors.endsOn?.message}>
          {(fieldControl) => <Input {...fieldControl} {...register('endsOn')} type="date" min={today} />}
        </FormField>
      </div>
      {summary && (
        <p aria-live="polite" className="bg-muted flex items-start gap-2.5 rounded-lg p-3 text-sm">
          <CalendarClock aria-hidden className="text-muted-foreground mt-0.5 size-4 shrink-0" />
          {summary}
        </p>
      )}
    </div>
  )
}

export function CampaignDatesSection({ today, isLoading = false }: { today: DateKey; isLoading?: boolean }) {
  return (
    <Card className="p-5 sm:p-6">
      {isLoading ? (
        <div className="flex flex-col gap-5">
          <div className="flex gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-8 w-24" />
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      ) : (
        <CampaignDatesFields today={today} />
      )}
    </Card>
  )
}
