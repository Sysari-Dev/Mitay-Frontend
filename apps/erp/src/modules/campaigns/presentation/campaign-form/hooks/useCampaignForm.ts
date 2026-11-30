'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  createCampaignFormSchema,
  getCampaignDurationDays,
  type Campaign,
  type CampaignFormInput,
  type CampaignFormValues,
} from '@mitay/core/campaigns'
import { addDays, type DateKey } from '@mitay/core/shared-kernel'

const SIMULATED_SAVE_DELAY_MS = 900
const DEFAULT_DURATION_DAYS = 7

function toFormInput(campaign: Campaign): CampaignFormInput {
  return {
    title: campaign.title,
    description: campaign.description ?? '',
    bannerUrl: campaign.bannerUrl,
    squareImageUrl: campaign.squareImageUrl,
    startsOn: campaign.startsOn,
    endsOn: campaign.endsOn,
  }
}

function buildDefaultValues(today: DateKey, campaign?: Campaign, source?: Campaign): CampaignFormInput {
  if (campaign) return toFormInput(campaign)
  if (source) {
    return { ...toFormInput(source), startsOn: today, endsOn: addDays(today, getCampaignDurationDays(source) - 1) }
  }
  return { title: '', description: '', bannerUrl: null, squareImageUrl: null, startsOn: today, endsOn: addDays(today, DEFAULT_DURATION_DAYS - 1) }
}

export function useCampaignForm(today: DateKey, campaign?: Campaign, source?: Campaign) {
  const router = useRouter()
  const schema = useMemo(() => createCampaignFormSchema(today), [today])
  const form = useForm<CampaignFormInput, unknown, CampaignFormValues>({
    resolver: zodResolver(schema),
    defaultValues: buildDefaultValues(today, campaign, source),
    mode: 'onTouched',
  })
  const onSubmit = form.handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_SAVE_DELAY_MS))
    router.push('/campaigns')
  })
  return { form, onSubmit }
}
