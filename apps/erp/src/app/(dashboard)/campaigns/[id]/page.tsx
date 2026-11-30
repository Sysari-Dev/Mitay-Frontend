import { CampaignFormView } from '@/modules/campaigns/presentation/campaign-form/CampaignFormView'

export const metadata = { title: 'Editar campaña' }

export default function Page() {
  return <CampaignFormView mode="edit" />
}
