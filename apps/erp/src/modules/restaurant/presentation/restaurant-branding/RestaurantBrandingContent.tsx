'use client'

import { FormProvider } from 'react-hook-form'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { FormActionsBar } from '@mitay/ui/molecules/form-actions-bar'
import { RestaurantBrandingBody } from '@/modules/restaurant/presentation/restaurant-branding/RestaurantBrandingBody'
import { useRestaurantBrandingForm } from '@/modules/restaurant/presentation/restaurant-branding/hooks/useRestaurantBrandingForm'

export function RestaurantBrandingContent() {
  const status = usePreviewState()
  const { form, onSubmit } = useRestaurantBrandingForm()
  if (status === 'loading') return <RestaurantBrandingBody isLoading />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar tu marca" />
  }
  const { isDirty, isSubmitting } = form.formState
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={onSubmit} aria-label="Marca del restaurante" className="flex flex-col gap-6">
        <RestaurantBrandingBody />
        <FormActionsBar isDirty={isDirty} isSubmitting={isSubmitting} onDiscard={() => form.reset()} />
      </form>
    </FormProvider>
  )
}
