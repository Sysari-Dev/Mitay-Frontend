'use client'

import type { DateKey } from '@mitay/core/shared-kernel'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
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
    return <ErrorState title="No pudimos cargar tu inicio" />
  }
  return (
    <DashboardBody
      dashboard={dashboard}
      appPromo={isAppPromoVisible ? <AppPromoSection onDismiss={dismissAppPromo} /> : null}
    />
  )
}
