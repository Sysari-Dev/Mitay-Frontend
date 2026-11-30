'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CalendarDays, CircleStop, Copy, Ellipsis, Eye, EyeOff, Pencil, Trash2 } from 'lucide-react'
import { getCampaignTiming, type Campaign } from '@mitay/core/campaigns'
import type { DateKey } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { cn } from '@mitay/ui/lib/utils'
import { ConfirmDialog } from '@mitay/ui/molecules/confirm-dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@mitay/ui/organisms/dropdown-menu'
import {
  campaignVisibilityLabels,
  describeCampaignTiming,
  formatDateRange,
} from '@/modules/campaigns/presentation/shared/campaignCopy'
import { CampaignImage } from '@/modules/campaigns/presentation/shared/components/CampaignImage'
import { CampaignStatusBadge } from '@/modules/campaigns/presentation/shared/components/CampaignStatusBadge'

type CampaignCardProps = {
  campaign: Campaign
  today: DateKey
  onEndNow: (campaignId: string) => void
  onRemove: (campaignId: string) => void
}

type PendingConfirmation = 'end' | 'remove' | null

export function CampaignCard({ campaign, today, onEndNow, onRemove }: CampaignCardProps) {
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation>(null)
  const timing = getCampaignTiming(campaign, today)
  const isExpired = timing.status === 'expired'
  const VisibilityIcon = isExpired ? EyeOff : Eye
  return (
    <li className="bg-card border-border relative flex flex-col overflow-hidden rounded-xl border">
      <CampaignImage
        imageUrl={campaign.bannerUrl}
        format="banner"
        isDimmed={isExpired}
        sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
      />
      <CampaignStatusBadge status={timing.status} className="absolute top-3 left-3 shadow-sm" />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            color="neutral"
            size="icon"
            aria-label={`Acciones de ${campaign.title}`}
            className="bg-background/90 hover:bg-background absolute top-2 right-2 shadow-sm backdrop-blur"
          >
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {!isExpired && (
            <DropdownMenuItem asChild>
              <Link href={`/campaigns/new?from=${campaign.id}`}>
                <Copy aria-hidden />
                Duplicar
              </Link>
            </DropdownMenuItem>
          )}
          {timing.status === 'active' && (
            <DropdownMenuItem onSelect={() => setPendingConfirmation('end')}>
              <CircleStop aria-hidden />
              Finalizar ahora
            </DropdownMenuItem>
          )}
          <DropdownMenuItem tone="destructive" onSelect={() => setPendingConfirmation('remove')}>
            <Trash2 aria-hidden />
            Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h3 className={cn('line-clamp-2 font-sans text-base leading-snug font-semibold', isExpired && 'text-muted-foreground')}>
            {campaign.title}
          </h3>
          {campaign.description && <p className="text-muted-foreground line-clamp-2 text-sm">{campaign.description}</p>}
        </div>
        <div className="mt-auto flex flex-col gap-1.5 text-sm">
          <p className="flex items-center gap-2">
            <CalendarDays aria-hidden className="text-muted-foreground size-4 shrink-0" />
            <span className="tabular-nums">{formatDateRange(campaign.startsOn, campaign.endsOn)}</span>
            <span aria-hidden className="text-muted-foreground">
              ·
            </span>
            <span className={cn(timing.status === 'active' && timing.daysLeft <= 2 ? 'font-medium' : 'text-muted-foreground')}>
              {describeCampaignTiming(timing)}
            </span>
          </p>
          <p className="text-muted-foreground flex items-center gap-2">
            <VisibilityIcon aria-hidden className="size-4 shrink-0" />
            {campaignVisibilityLabels[timing.status]}
          </p>
        </div>
        {!isExpired && (
          <Button asChild variant="outline" color="neutral" size="sm" className="self-start">
            <Link href={`/campaigns/${campaign.id}`}>
              <Pencil aria-hidden />
              Editar
            </Link>
          </Button>
        )}
        {isExpired && (
          <Button asChild variant="outline" color="neutral" size="sm" className="self-start">
            <Link href={`/campaigns/new?from=${campaign.id}`}>
              <Copy aria-hidden />
              Repetir campaña
            </Link>
          </Button>
        )}
      </div>
      <ConfirmDialog
        open={pendingConfirmation === 'end'}
        onOpenChange={(open) => !open && setPendingConfirmation(null)}
        title={`¿Finalizar «${campaign.title}» ahora?`}
        description="Dejará de verse en tu carta de inmediato. Podrás repetirla cuando quieras."
        confirmLabel="Finalizar campaña"
        tone="primary"
        onConfirm={() => onEndNow(campaign.id)}
      />
      <ConfirmDialog
        open={pendingConfirmation === 'remove'}
        onOpenChange={(open) => !open && setPendingConfirmation(null)}
        title={`¿Eliminar «${campaign.title}»?`}
        description="Se borrará de tu lista de campañas y no podrás recuperarla."
        confirmLabel="Eliminar campaña"
        onConfirm={() => onRemove(campaign.id)}
      />
    </li>
  )
}
