import { cn } from '@mitay/ui/lib/utils'
import { MitayQrCode, QR_PAPER_COLOR } from '@/shared/components/MitayQrCode'
import { APP_DOWNLOAD_URL } from '@/shared/config/appDownload'

type AppDownloadQrProps = {
  size?: number
  className?: string
}

export function AppDownloadQr({ size = 112, className }: AppDownloadQrProps) {
  return (
    <div className={cn('border-border w-fit shrink-0 rounded-xl border p-2', className)} style={{ backgroundColor: QR_PAPER_COLOR }}>
      <div style={{ width: size, height: size }}>
        <MitayQrCode value={APP_DOWNLOAD_URL} title="Código QR para descargar la app MITAY" className="size-full" />
      </div>
    </div>
  )
}
