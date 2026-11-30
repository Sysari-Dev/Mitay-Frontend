'use client'

import Link from 'next/link'
import { RotateCw, TriangleAlert } from 'lucide-react'
import type { DateKey } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { usePreviewState } from '@/shared/hooks/usePreviewState'
import { DashboardBody } from '@/modules/analytics/presentation/dashboard/DashboardBody'
import { useDashboard } from '@/modules/analytics/presentation/dashboard/hooks/useDashboard'

export function DashboardContent({ today, nowIso }: { today: DateKey; nowIso: string }) {
  const status = usePreviewState()
  const dashboard = useDashboard({ today, nowIso, hasNoOrderIntents: status === 'empty' })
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
  return <DashboardBody dashboard={dashboard} />
}
