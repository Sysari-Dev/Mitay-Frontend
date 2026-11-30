import { CampaignFormView } from '@/modules/campaigns/presentation/campaign-form/CampaignFormView'

export const metadata = { title: 'Nueva campaña' }

export default function Page() {
  return <CampaignFormView mode="create" />
}
