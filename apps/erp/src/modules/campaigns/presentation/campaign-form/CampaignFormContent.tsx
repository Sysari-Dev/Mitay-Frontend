'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams, useSearchParams } from 'next/navigation'
import { FormProvider, useWatch } from 'react-hook-form'
import { CalendarX2, Copy, Info, RotateCw, SearchX, TriangleAlert } from 'lucide-react'
import { getCampaignStatus } from '@mitay/core/campaigns'
import type { DateKey } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { FormActionsBar } from '@/shared/components/FormActionsBar'
import { usePreviewState } from '@/shared/hooks/usePreviewState'
import { CampaignFormBody } from '@/modules/campaigns/presentation/campaign-form/CampaignFormBody'
import { useCampaignForm } from '@/modules/campaigns/presentation/campaign-form/hooks/useCampaignForm'
import { buildCampaignsFixture } from '@/modules/campaigns/presentation/shared/fixtures/campaignsFixture'

export type CampaignFormMode = 'create' | 'edit'

export function CampaignFormContent({ mode, today }: { mode: CampaignFormMode; today: DateKey }) {
  const status = usePreviewState()
  const params = useParams<{ id?: string }>()
  const searchParams = useSearchParams()
  const [campaigns] = useState(() => buildCampaignsFixture(today))
  const campaign = mode === 'edit' ? campaigns.find((item) => item.id === params.id) : undefined
  const sourceId = mode === 'create' ? searchParams.get('from') : null
  const source = sourceId ? campaigns.find((item) => item.id === sourceId) : undefined
  const { form, onSubmit } = useCampaignForm(today, campaign, source)
  const startsOn = useWatch({ control: form.control, name: 'startsOn' })
  if (status === 'loading') return <CampaignFormBody />
  if (status === 'error') {
    return (
      <EmptyState
        tone="destructive"
        icon={<TriangleAlert />}
        title="No pudimos cargar la campaña"
        description="Revisa tu conexión a internet e inténtalo de nuevo."
        action={
          <Button variant="outline" color="neutral" onClick={() => window.location.reload()}>
            <RotateCw aria-hidden />
            Reintentar
          </Button>
        }
      />
    )
  }
  if (mode === 'edit' && !campaign) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="No encontramos esta campaña"
        description="Puede que se haya eliminado."
        action={
          <Button asChild variant="outline" color="neutral">
            <Link href="/campaigns">Volver a Campañas</Link>
          </Button>
        }
      />
    )
  }
  if (campaign && getCampaignStatus(campaign, today) === 'expired') {
    return (
      <EmptyState
        icon={<CalendarX2 />}
        title="Esta campaña ya terminó"
        description="Las campañas vencidas no se editan. Puedes repetirla con nuevas fechas."
        action={
          <Button asChild>
            <Link href={`/campaigns/new?from=${campaign.id}`}>
              <Copy aria-hidden />
              Repetir campaña
            </Link>
          </Button>
        }
      />
    )
  }
  const { isDirty, isSubmitting } = form.formState
  const isDuplicate = source !== undefined
  const isScheduled = startsOn > today
  const createLabel = isScheduled ? 'Programar campaña' : 'Publicar campaña'
  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={onSubmit}
        aria-label={mode === 'create' ? 'Nueva campaña' : 'Editar campaña'}
        className="flex flex-col gap-6"
      >
        {isDuplicate && (
          <p className="border-info/40 bg-info/5 flex items-start gap-2.5 rounded-xl border p-4 text-sm">
            <Info aria-hidden className="text-info mt-0.5 size-4 shrink-0" />
            <span>
              Copiamos los datos de <span className="font-medium">«{source.title}»</span> con la misma duración desde hoy. Revisa las
              fechas antes de publicar.
            </span>
          </p>
        )}
        <CampaignFormBody today={today} />
        <FormActionsBar
          isDirty={isDirty || isDuplicate}
          isSubmitting={isSubmitting}
          cancelHref="/campaigns"
          submitLabel={mode === 'create' ? createLabel : 'Guardar cambios'}
          idleMessage={mode === 'create' ? 'Completa los datos de tu campaña' : 'No hay cambios por guardar'}
        />
      </form>
    </FormProvider>
  )
}
