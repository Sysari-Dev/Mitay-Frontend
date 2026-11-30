import { connection } from 'next/server'
import { toDateKey, type DateKey } from '@mitay/core/shared-kernel'

export type RequestTime = {
  today: DateKey
  nowIso: string
}

export async function readRequestTime(): Promise<RequestTime> {
  await connection()
  const now = new Date()
  return { today: toDateKey(now), nowIso: now.toISOString() }
}
