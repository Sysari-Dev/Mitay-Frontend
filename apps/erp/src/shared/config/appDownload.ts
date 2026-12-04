import { WEB_URL } from '@/shared/config/webUrl'

export const APP_DOWNLOAD_URL = `${WEB_URL}/app`

export const APP_STORE_URLS = {
  googlePlay: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? null,
  appStore: process.env.NEXT_PUBLIC_APP_STORE_URL ?? null,
}
