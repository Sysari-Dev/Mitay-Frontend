import { cookies } from 'next/headers'
import { parseViewMode, type ViewMode } from '@/modules/catalog/presentation/shared/viewMode'

export async function readViewModeCookie(cookieName: string): Promise<ViewMode> {
  const cookieStore = await cookies()
  return parseViewMode(cookieStore.get(cookieName)?.value)
}
