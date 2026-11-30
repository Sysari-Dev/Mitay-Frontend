import { FileText, LoaderCircle } from 'lucide-react'
import type { MenuPdfReadProgress } from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import { Card } from '@mitay/ui/atoms/card'

type MenuAnalyzingSectionProps = {
  fileName: string
  progress: MenuPdfReadProgress | null
  onCancel: () => void
}

export function MenuAnalyzingSection({ fileName, progress, onCancel }: MenuAnalyzingSectionProps) {
  const percent = progress ? Math.round((progress.page / progress.totalPages) * 100) : 5
  const label = progress ? `Leyendo página ${progress.page} de ${progress.totalPages}…` : 'Abriendo el PDF…'
  return (
    <section aria-labelledby="menu-analyzing-title" className="mx-auto w-full max-w-xl">
      <Card className="flex flex-col items-center gap-6 px-6 py-10 text-center">
        <span aria-hidden className="bg-primary/10 text-primary relative flex size-16 items-center justify-center rounded-full">
          <FileText className="size-7" />
          <LoaderCircle className="text-primary absolute -right-1 -bottom-1 size-6 animate-spin motion-reduce:animate-none" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 id="menu-analyzing-title" className="text-lg font-semibold">
            Analizando tu carta…
          </h2>
          <p className="text-muted-foreground max-w-full truncate text-sm">{fileName}</p>
        </div>
        <div className="flex w-full flex-col gap-2">
          <div
            role="progressbar"
            aria-label="Progreso del análisis"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="bg-muted h-2 w-full overflow-hidden rounded-full"
          >
            <div
              className="bg-primary h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {label}
          </p>
        </div>
        <Button variant="outline" color="neutral" onClick={onCancel}>
          Cancelar
        </Button>
      </Card>
    </section>
  )
}
