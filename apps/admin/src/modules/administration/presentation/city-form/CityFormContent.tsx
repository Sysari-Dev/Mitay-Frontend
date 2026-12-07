'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { FormProvider } from 'react-hook-form'
import { SearchX } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { FormActionsBar } from '@mitay/ui/molecules/form-actions-bar'
import { CityFormBody } from '@/modules/administration/presentation/city-form/CityFormBody'
import { useCityForm } from '@/modules/administration/presentation/city-form/hooks/useCityForm'
import { managedCitiesFixture } from '@/modules/administration/presentation/shared/fixtures/managedCitiesFixture'

export type CityFormMode = 'create' | 'edit'

export function CityFormContent({ mode }: { mode: CityFormMode }) {
  const status = usePreviewState()
  const params = useParams<{ id?: string }>()
  const city = mode === 'edit' ? managedCitiesFixture.find((item) => item.id === params.id) : undefined
  const { form, onSubmit, savedCity, wasSaved } = useCityForm(city, managedCitiesFixture)
  if (status === 'loading') return <CityFormBody isLoading />
  if (status === 'error') return <ErrorState title="No pudimos cargar la ciudad" />
  if (mode === 'edit' && !city) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="No encontramos esta ciudad"
        description="Puede que el enlace esté mal escrito."
        action={
          <Button asChild variant="outline" color="neutral">
            <Link href="/cities">Ver todas las ciudades</Link>
          </Button>
        }
      />
    )
  }
  const { isDirty, isSubmitting } = form.formState
  const isCreating = mode === 'create'
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={onSubmit}
        aria-label={isCreating ? 'Nueva ciudad' : 'Editar ciudad'}
        className="flex flex-col gap-6"
      >
        <CityFormBody savedCity={savedCity} />
        <FormActionsBar
          isDirty={isDirty}
          isSubmitting={isSubmitting}
          cancelHref="/cities"
          submitLabel={isCreating ? 'Crear ciudad' : 'Guardar cambios'}
          idleMessage={isCreating ? 'Completa los datos de la ciudad' : wasSaved ? 'Cambios guardados' : 'No hay cambios por guardar'}
        />
      </form>
    </FormProvider>
  )
}
