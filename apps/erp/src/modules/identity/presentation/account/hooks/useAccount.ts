'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import type { Account, AuthProvider } from '@mitay/core/identity'
import { accountFixture } from '@/modules/identity/presentation/shared/fixtures/accountFixture'
import { redirectToWeb } from '@/modules/identity/presentation/shared/redirectToWeb'

const SIMULATED_REQUEST_MS = 900

function usePreviewProvider(): AuthProvider | null {
  const searchParams = useSearchParams()
  if (process.env.NODE_ENV === 'production') return null
  return searchParams.get('provider') === 'google' ? 'google' : null
}

function simulateRequest() {
  return new Promise((resolve) => setTimeout(resolve, SIMULATED_REQUEST_MS))
}

export type PendingAccountAction = 'sign-out' | 'sign-out-everywhere' | 'delete' | null

export function useAccount() {
  const previewProvider = usePreviewProvider()
  const [pendingAction, setPendingAction] = useState<PendingAccountAction>(null)
  const [isDeleted, setIsDeleted] = useState(false)
  const account: Account = { ...accountFixture, provider: previewProvider ?? accountFixture.provider }

  async function run(action: Exclude<PendingAccountAction, null>, onDone: () => void) {
    setPendingAction(action)
    await simulateRequest()
    setPendingAction(null)
    onDone()
  }

  return {
    account,
    pendingAction,
    isDeleted,
    signOut: () => run('sign-out', redirectToWeb),
    signOutEverywhere: () => run('sign-out-everywhere', redirectToWeb),
    deleteAccount: () => run('delete', () => setIsDeleted(true)),
  }
}

export type AccountController = ReturnType<typeof useAccount>
