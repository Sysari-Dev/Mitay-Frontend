'use client'

import { useMemo, useState } from 'react'
import {
  countCampaignsByStatus,
  endCampaignNow,
  filterCampaignsByStatus,
  sortCampaigns,
  type Campaign,
  type CampaignStatusFilter,
} from '@mitay/core/campaigns'
import type { DateKey } from '@mitay/core/shared-kernel'
import { buildCampaignsFixture } from '@/modules/campaigns/presentation/shared/fixtures/campaignsFixture'

export function useCampaigns(today: DateKey, initialCampaigns?: Campaign[]) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => initialCampaigns ?? buildCampaignsFixture(today))
  const [statusFilter, setStatusFilter] = useState<CampaignStatusFilter>('all')
  const counts = useMemo(() => countCampaignsByStatus(campaigns, today), [campaigns, today])
  const visibleCampaigns = useMemo(
    () => sortCampaigns(filterCampaignsByStatus(campaigns, statusFilter, today), today),
    [campaigns, statusFilter, today],
  )
  return {
    today,
    campaigns,
    visibleCampaigns,
    counts,
    statusFilter,
    setStatusFilter,
    endNow: (campaignId: string) =>
      setCampaigns((current) =>
        current.map((campaign) => (campaign.id === campaignId ? endCampaignNow(campaign, today) : campaign)),
      ),
    remove: (campaignId: string) => setCampaigns((current) => current.filter((campaign) => campaign.id !== campaignId)),
  }
}

export type CampaignsController = ReturnType<typeof useCampaigns>
