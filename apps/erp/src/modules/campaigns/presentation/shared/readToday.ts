import { connection } from 'next/server'
import { toDateKey, type DateKey } from '@mitay/core/shared-kernel'

export async function readToday(): Promise<DateKey> {
  await connection()
  return toDateKey(new Date())
}
