'use client'

import { useState } from 'react'
import { Ban, CircleCheck, RotateCcw } from 'lucide-react'
import { getAccountStatus, type AccountSuspension } from '@mitay/core/administration'
import { Button } from '@mitay/ui/atoms/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { SuspendAccountDialog, type SuspendAccountCopy } from '@/modules/administration/presentation/shared/components/SuspendAccountDialog'
import type { ModerationChange } from '@/modules/administration/presentation/shared/hooks/useAccountModeration'
import { formatAdminDate } from '@/modules/administration/presentation/shared/adminCopy'

export type AccountStatusCopy = {
  activeDescription: string
  suspendedDescription: string
  suspendLabel: string
  reactivateLabel: string
  reactivateTitle: string
  reactivateDescription: string
  changeMessages: Record<ModerationChange, string>
  suspendDialog: SuspendAccountCopy
}

type AccountStatusCardProps = {
  suspension: AccountSuspension | null
  lastChange: ModerationChange | null
  copy: AccountStatusCopy
  onSuspend: (reason: string) => void
  onReactivate: () => void
}

export function AccountStatusCard({ suspension, lastChange, copy, onSuspend, onReactivate }: AccountStatusCardProps) {
  const [isSuspendOpen, setIsSuspendOpen] = useState(false)
  const [isReactivateOpen, setIsReactivateOpen] = useState(false)
  const isSuspended = getAccountStatus({ suspension }) === 'suspended'
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Estado</CardTitle>
          <CardDescription>{isSuspended ? copy.suspendedDescription : copy.activeDescription}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {suspension && (
          <div className="border-destructive/30 bg-destructive/5 flex flex-col gap-1 rounded-lg border p-4">
            <p className="text-sm font-medium">Motivo de la suspensión</p>
            <p className="text-sm">{suspension.reason}</p>
            <p className="text-muted-foreground text-xs">Desde el {formatAdminDate(suspension.suspendedOn)}</p>
          </div>
        )}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {isSuspended ? (
            <Button onClick={() => setIsReactivateOpen(true)} className="sm:self-start">
              <RotateCcw aria-hidden />
              {copy.reactivateLabel}
            </Button>
          ) : (
            <Button variant="outline" color="destructive" onClick={() => setIsSuspendOpen(true)} className="sm:self-start">
              <Ban aria-hidden />
              {copy.suspendLabel}
            </Button>
          )}
          <p role="status" className="text-sm">
            {lastChange && (
              <span className="flex items-start gap-1.5">
                <CircleCheck aria-hidden className="text-success mt-0.5 size-4 shrink-0" />
                {copy.changeMessages[lastChange]}
              </span>
            )}
          </p>
        </div>
      </CardContent>
      <SuspendAccountDialog copy={copy.suspendDialog} open={isSuspendOpen} onOpenChange={setIsSuspendOpen} onSuspend={onSuspend} />
      <ConfirmDialog
        open={isReactivateOpen}
        onOpenChange={setIsReactivateOpen}
        title={copy.reactivateTitle}
        description={copy.reactivateDescription}
        confirmLabel="Reactivar"
        tone="primary"
        onConfirm={onReactivate}
      />
    </Card>
  )
}
