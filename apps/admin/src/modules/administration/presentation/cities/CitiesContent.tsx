'use client'

import { sortCities } from '@mitay/core/administration'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { CitiesBody } from '@/modules/administration/presentation/cities/CitiesBody'
import { managedCitiesFixture } from '@/modules/administration/presentation/shared/fixtures/managedCitiesFixture'

export function CitiesContent() {
  const status = usePreviewState()
  if (status === 'loading') return <CitiesBody />
  if (status === 'error') return <ErrorState title="No pudimos cargar las ciudades" />
  return <CitiesBody cities={status === 'empty' ? [] : sortCities(managedCitiesFixture)} />
}
