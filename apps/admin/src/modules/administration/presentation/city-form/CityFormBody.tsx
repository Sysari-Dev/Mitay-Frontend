import type { ManagedCity } from '@mitay/core/administration'
import { CityCenterSection } from '@/modules/administration/presentation/city-form/sections/CityCenterSection'
import { CityDetailsSection } from '@/modules/administration/presentation/city-form/sections/CityDetailsSection'
import { CityStatusSection } from '@/modules/administration/presentation/city-form/sections/CityStatusSection'

type CityFormBodyProps = {
  isLoading?: boolean
  savedCity?: ManagedCity
}

export function CityFormBody({ isLoading = false, savedCity }: CityFormBodyProps) {
  return (
    <div aria-busy={isLoading} className="flex flex-col gap-6">
      {isLoading && (
        <span role="status" className="sr-only">
          Cargando ciudad
        </span>
      )}
      <CityDetailsSection isLoading={isLoading} isEditing={Boolean(savedCity)} isPublished={savedCity?.isActive} />
      <CityCenterSection isLoading={isLoading} />
      <CityStatusSection isLoading={isLoading} savedCity={savedCity} />
    </div>
  )
}
