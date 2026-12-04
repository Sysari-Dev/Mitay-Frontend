import Image from 'next/image'
import { Megaphone } from 'lucide-react'
import { cn } from '@mitay/ui/lib/utils'

type CampaignImageProps = {
  imageUrl: string | null
  format: 'banner' | 'square'
  isDimmed?: boolean
  sizes: string
  className?: string
}

export function CampaignImage({ imageUrl, format, isDimmed = false, sizes, className }: CampaignImageProps) {
  return (
    <div
      className={cn(
        'bg-primary/10 dark:bg-muted text-primary relative flex items-center justify-center overflow-hidden',
        format === 'banner' ? 'aspect-3/1' : 'aspect-square',
        isDimmed && 'opacity-60 grayscale',
        className,
      )}
    >
      {imageUrl ? (
        <Image src={imageUrl} alt="" fill unoptimized sizes={sizes} className="object-cover" />
      ) : (
        <Megaphone aria-hidden className="size-7" />
      )}
    </div>
  )
}
