'use client'

import { QRCodeSVG } from 'qrcode.react'

const QR_INK = '#1c1917'
export const QR_PAPER_COLOR = '#ffffff'
const QR_LOGO_SRC = '/icon.svg'
const QR_RENDER_SIZE = 512
const QR_LOGO_RATIO = 0.22

type MitayQrCodeProps = {
  value: string
  title: string
  className?: string
}

export function MitayQrCode({ value, title, className }: MitayQrCodeProps) {
  const logoSize = Math.round(QR_RENDER_SIZE * QR_LOGO_RATIO)

  return (
    <QRCodeSVG
      value={value}
      size={QR_RENDER_SIZE}
      level="H"
      fgColor={QR_INK}
      bgColor={QR_PAPER_COLOR}
      title={title}
      className={className}
      imageSettings={{ src: QR_LOGO_SRC, height: logoSize, width: logoSize, excavate: true }}
    />
  )
}
