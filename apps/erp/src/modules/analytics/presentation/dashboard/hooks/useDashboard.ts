'use client'

import { useMemo } from 'react'
import { fillMissingDays, sumOrderIntents } from '@mitay/core/analytics'
import { countCampaignsByStatus } from '@mitay/core/campaigns'
import { getRestaurantOpenStatus } from '@mitay/core/restaurant'
import type { DateKey } from '@mitay/core/shared-kernel'
import { buildOrderIntentsFixture } from '@/modules/analytics/presentation/shared/fixtures/orderIntentsFixture'
import { buildCampaignsFixture } from '@/modules/campaigns/presentation/shared/fixtures/campaignsFixture'
import { dishesFixture } from '@/modules/catalog/presentation/shared/fixtures/catalogFixture'
import { accountFixture } from '@/modules/identity/presentation/shared/fixtures/accountFixture'
import { restaurantProfileFixture } from '@/modules/restaurant/presentation/shared/fixtures/restaurantProfileFixture'

type UseDashboardOptions = {
  today: DateKey
  nowIso: string
  hasNoOrderIntents: boolean
}

export function useDashboard({ today, nowIso, hasNoOrderIntents }: UseDashboardOptions) {
  return useMemo(() => {
    const dailyOrderIntents = fillMissingDays(hasNoOrderIntents ? [] : buildOrderIntentsFixture(today), today)
    const campaignCounts = countCampaignsByStatus(buildCampaignsFixture(today), today)
    return {
      firstName: accountFixture.fullName.split(' ')[0] ?? accountFixture.fullName,
      restaurantName: restaurantProfileFixture.tradeName,
      openStatus: getRestaurantOpenStatus(restaurantProfileFixture, new Date(nowIso)),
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
