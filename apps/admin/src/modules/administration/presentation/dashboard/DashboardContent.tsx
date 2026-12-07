'use client'

import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { DashboardBody } from '@/modules/administration/presentation/dashboard/DashboardBody'
import { useDashboardStats } from '@/modules/administration/presentation/dashboard/hooks/useDashboardStats'
import { managedCustomersFixture } from '@/modules/administration/presentation/shared/fixtures/managedCustomersFixture'

export function DashboardContent() {
  const status = usePreviewState()
  const stats = useDashboardStats(status === 'empty' ? [] : managedCustomersFixture)
  if (status === 'loading') return <DashboardBody />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar las estadísticas" />
  }
  return <DashboardBody stats={stats} />
}
