'use client'

import { useState } from 'react'
import { reactivateAccount, suspendAccount, type SuspendableAccount } from '@mitay/core/administration'
import { toDateKey } from '@mitay/core/shared-kernel'

export type ModerationChange = 'suspended' | 'reactivated'

export function useAccountModeration<T extends SuspendableAccount>(initialAccount: T) {
  const [account, setAccount] = useState(initialAccount)
  const [lastChange, setLastChange] = useState<ModerationChange | null>(null)

  function suspend(reason: string) {
    setAccount((current) => suspendAccount(current, reason, toDateKey(new Date())))
    setLastChange('suspended')
  }

  function reactivate() {
    setAccount((current) => reactivateAccount(current))
    setLastChange('reactivated')
  }

  return { account, lastChange, suspend, reactivate }
}

export type AccountModerationController<T extends SuspendableAccount> = ReturnType<typeof useAccountModeration<T>>
