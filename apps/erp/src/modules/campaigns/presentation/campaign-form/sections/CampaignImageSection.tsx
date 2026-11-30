'use client'

import { useFormContext } from 'react-hook-form'
import { CircleAlert } from 'lucide-react'
import { CAMPAIGN_IMAGE_MAX_BYTES, validateCampaignImage, type CampaignFormInput } from '@mitay/core/campaigns'
import { formatMegabytes, IMAGE_ACCEPTED_TYPES } from '@mitay/core/shared-kernel'
import { Card } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { ImageDropzone } from '@mitay/ui/organisms/image-dropzone'
import { useLocalImageField } from '@/shared/hooks/useLocalImageField'

const maxSize = formatMegabytes(CAMPAIGN_IMAGE_MAX_BYTES)

function CampaignImageFields() {
  const { formState, clearErrors } = useFormContext<CampaignFormInput>()
  const banner = useLocalImageField<CampaignFormInput, 'bannerUrl'>('bannerUrl')
  const square = useLocalImageField<CampaignFormInput, 'squareImageUrl'>('squareImageUrl')
  const bannerError = formState.errors.bannerUrl?.message
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <ImageDropzone
          label="Banner horizontal"
          hint={`3:1, por ejemplo 1200 × 400 px. JPG, PNG o WebP de hasta ${maxSize}.`}
          accept={IMAGE_ACCEPTED_TYPES}
          previewUrl={banner.previewUrl}
          onFileAccepted={(file) => {
            banner.accept(file)
            clearErrors('bannerUrl')
          }}
          onRemove={banner.remove}
          validate={validateCampaignImage}
          aspect="banner"
        />
        {bannerError && (
          <p role="alert" className="text-destructive flex items-start gap-1.5 text-xs">
            <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
            {bannerError}
          </p>
        )}
      </div>
      <ImageDropzone
        label="Versión cuadrada (opcional)"
        hint={`1:1, por ejemplo 1080 × 1080 px. Si no la subes, se recorta el banner.`}
        accept={IMAGE_ACCEPTED_TYPES}
        previewUrl={square.previewUrl}
        onFileAccepted={square.accept}
        onRemove={square.remove}
        validate={validateCampaignImage}
        aspect="square"
        className="max-w-56"
      />
    </div>
  )
}

export function CampaignImageSection({ isLoading = false }: { isLoading?: boolean }) {
  return (
    <Card className="p-5 sm:p-6">
      {isLoading ? (
        <div className="flex flex-col gap-6">
          <Skeleton className="aspect-3/1 w-full rounded-xl" />
          <Skeleton className="aspect-square w-full max-w-56 rounded-xl" />
        </div>
      ) : (
        <CampaignImageFields />
      )}
    </Card>
  )
}
