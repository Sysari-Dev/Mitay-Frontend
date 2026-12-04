'use client'

import Link from 'next/link'
import { RotateCw, TriangleAlert } from 'lucide-react'
import type { DateKey } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { usePreviewState } from '@/shared/hooks/usePreviewState'
import { DashboardBody } from '@/modules/analytics/presentation/dashboard/DashboardBody'
import { useAppPromo } from '@/modules/analytics/presentation/dashboard/hooks/useAppPromo'
import { useDashboard } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'
import { AppPromoSection } from '@/modules/analytics/presentation/dashboard/sections/AppPromoSection'

type DashboardContentProps = {
  today: DateKey
  nowIso: string
  isAppPromoDismissed: boolean
}

export function DashboardContent({ today, nowIso, isAppPromoDismissed }: DashboardContentProps) {
  const status = usePreviewState()
  const dashboard = useDashboard({ today, nowIso, hasNoOrderIntents: status === 'empty' })
  const { isAppPromoVisible, dismissAppPromo } = useAppPromo(isAppPromoDismissed)
  if (status === 'loading') return <DashboardBody />
  if (status === 'error') {
    return (
      <EmptyState
        tone="destructive"
        icon={<TriangleAlert />}
        title="No pudimos cargar tu inicio"
        description="Revisa tu conexión a internet e inténtalo de nuevo."
        action={
          <Button asChild variant="outline" color="neutral">
            <Link href="/">
              <RotateCw aria-hidden />
              Reintentar
            </Link>
          </Button>
        }
      />
    )
  }
  return (
    <DashboardBody
      dashboard={dashboard}
      appPromo={isAppPromoVisible ? <AppPromoSection onDismiss={dismissAppPromo} /> : null}
    />
  )
}
