import { WEB_URL } from '@/shared/config/webUrl'

export function redirectToWeb() {
  window.location.assign(WEB_URL)
}
