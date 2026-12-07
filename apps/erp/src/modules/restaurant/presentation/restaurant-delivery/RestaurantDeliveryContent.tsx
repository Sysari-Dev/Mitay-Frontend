'use client'

import { FormProvider } from 'react-hook-form'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { FormActionsBar } from '@mitay/ui/molecules/form-actions-bar'
import { RestaurantDeliveryBody } from '@/modules/restaurant/presentation/restaurant-delivery/RestaurantDeliveryBody'
import { useRestaurantCoverageForm } from '@/modules/restaurant/presentation/restaurant-delivery/hooks/useRestaurantCoverageForm'

export function RestaurantDeliveryContent() {
  const status = usePreviewState()
  const { form, onSubmit } = useRestaurantCoverageForm()
  if (status === 'loading') return <RestaurantDeliveryBody isLoading />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar tu cobertura" />
  }
  const { isDirty, isSubmitting } = form.formState
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={onSubmit} aria-label="Cobertura de reparto" className="flex flex-col gap-6">
        <RestaurantDeliveryBody />
        <FormActionsBar isDirty={isDirty} isSubmitting={isSubmitting} onDiscard={() => form.reset()} />
      </form>
    </FormProvider>
  )
}
