'use client'

import { FormProvider } from 'react-hook-form'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { FormActionsBar } from '@mitay/ui/molecules/form-actions-bar'
import { RestaurantScheduleBody } from '@/modules/restaurant/presentation/restaurant-schedule/RestaurantScheduleBody'
import { useWeeklyScheduleForm } from '@/modules/restaurant/presentation/restaurant-schedule/hooks/useWeeklyScheduleForm'

export function RestaurantScheduleContent() {
  const status = usePreviewState()
  const { form, onSubmit } = useWeeklyScheduleForm()
  if (status === 'loading') return <RestaurantScheduleBody isLoading />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar tu horario" />
  }
  const { isDirty, isSubmitting } = form.formState
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={onSubmit} aria-label="Horario semanal" className="flex flex-col gap-6">
        <RestaurantScheduleBody />
        <FormActionsBar isDirty={isDirty} isSubmitting={isSubmitting} onDiscard={() => form.reset()} />
      </form>
    </FormProvider>
  )
}
