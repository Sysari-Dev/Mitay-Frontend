'use client'

import { RotateCw, TriangleAlert } from 'lucide-react'

import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'

type ErrorStateProps = {
  title: string
  description?: string
  onRetry?: () => void
  className?: string
}

function ErrorState({
  title,
  description = 'Revisa tu conexión a internet e inténtalo de nuevo.',
  onRetry = () => window.location.reload(),
  className,
}: ErrorStateProps) {
  return (
    <EmptyState
      tone="destructive"
      icon={<TriangleAlert />}
      title={title}
      description={description}
      className={className}
      action={
        <Button variant="outline" color="neutral" onClick={onRetry}>
          <RotateCw aria-hidden />
          Reintentar
        </Button>
      }
    />
  )
}

export { ErrorState, type ErrorStateProps }
