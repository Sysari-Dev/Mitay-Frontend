'use client'

import { useMemo } from 'react'
import { fillMissingDays, sumOrderIntents } from '@mitay/core/analytics'
import { countCampaignsByStatus } from '@mitay/core/campaigns'
import { isOpenNow, type DateKey } from '@mitay/core/shared-kernel'
import { buildOrderIntentsFixture } from '@/modules/analytics/presentation/shared/fixtures/orderIntentsFixture'
import { buildCampaignsFixture } from '@/modules/campaigns/presentation/shared/fixtures/campaignsFixture'
import { dishesFixture } from '@/modules/catalog/presentation/shared/fixtures/catalogFixture'
import { accountFixture } from '@/modules/identity/presentation/shared/fixtures/accountFixture'
import { restaurantProfileFixture } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'

export type OpenStatus = 'open' | 'closed' | 'paused'

type UseDashboardOptions = {
  today: DateKey
  nowIso: string
  hasNoOrderIntents: boolean
}

function getOpenStatus(nowIso: string): OpenStatus {
  if (!restaurantProfileFixture.isOpenManual) return 'paused'
  return isOpenNow(restaurantProfileFixture.schedule, new Date(nowIso)) ? 'open' : 'closed'
}

export function useDashboard({ today, nowIso, hasNoOrderIntents }: UseDashboardOptions) {
  return useMemo(() => {
    const dailyOrderIntents = fillMissingDays(hasNoOrderIntents ? [] : buildOrderIntentsFixture(today), today)
    const campaignCounts = countCampaignsByStatus(buildCampaignsFixture(today), today)
    return {
      firstName: accountFixture.fullName.split(' ')[0] ?? accountFixture.fullName,
      restaurantName: restaurantProfileFixture.tradeName,
      openStatus: getOpenStatus(nowIso),
      dailyOrderIntents,
      totalOrderIntents: sumOrderIntents(dailyOrderIntents),
      dishCount: dishesFixture.length,
      soldOutDishCount: dishesFixture.filter((dish) => !dish.isAvailable).length,
      activeCampaignCount: campaignCounts.active,
      scheduledCampaignCount: campaignCounts.scheduled,
    }
  }, [today, nowIso, hasNoOrderIntents])
}

export type DashboardData = ReturnType<typeof useDashboard>
