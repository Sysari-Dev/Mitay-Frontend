'use client'

import { Printer } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'

export function PrintPosterButton() {
  return (
    <Button onClick={() => window.print()}>
      <Printer aria-hidden />
      Imprimir cartel
    </Button>
  )
}
