import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { CityFormBody } from '@/modules/administration/presentation/city-form/CityFormBody'
import { CityFormContent, type CityFormMode } from '@/modules/administration/presentation/city-form/CityFormContent'

export function CityFormView({ mode }: { mode: CityFormMode }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
      <header className="flex flex-col gap-3">
        <Button asChild variant="link" color="neutral" size="sm" className="self-start">
          <Link href="/cities">
            <ArrowLeft aria-hidden />
            Ciudades
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{mode === 'create' ? 'Nueva ciudad' : 'Editar ciudad'}</h1>
      </header>
      <Suspense fallback={<CityFormBody isLoading />}>
        <CityFormContent mode={mode} />
      </Suspense>
    </div>
  )
}
