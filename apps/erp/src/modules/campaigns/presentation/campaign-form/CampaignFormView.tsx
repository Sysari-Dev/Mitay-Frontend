import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { CampaignFormBody } from '@/modules/campaigns/presentation/campaign-form/CampaignFormBody'
import { CampaignFormContent, type CampaignFormMode } from '@/modules/campaigns/presentation/campaign-form/CampaignFormContent'
import { readToday } from '@/modules/campaigns/presentation/shared/readToday'

async function CampaignFormContentForToday({ mode }: { mode: CampaignFormMode }) {
  const today = await readToday()
  return <CampaignFormContent mode={mode} today={today} />
}

export function CampaignFormView({ mode }: { mode: CampaignFormMode }) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
      <header className="flex flex-col gap-3">
        <Button asChild variant="link" color="neutral" size="sm" className="self-start">
          <Link href="/campaigns">
            <ArrowLeft aria-hidden />
            Campañas
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {mode === 'create' ? 'Nueva campaña' : 'Editar campaña'}
        </h1>
      </header>
      <Suspense fallback={<CampaignFormBody />}>
        <CampaignFormContentForToday mode={mode} />
      </Suspense>
    </div>
  )
}
