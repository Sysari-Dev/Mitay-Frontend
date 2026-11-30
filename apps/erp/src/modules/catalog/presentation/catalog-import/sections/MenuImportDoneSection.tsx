import Link from 'next/link'
import { CircleCheck, FileUp } from 'lucide-react'
import type { MenuImportSummary } from '@mitay/core/catalog'
import { Button } from '@mitay/ui/atoms/button'
import { Card } from '@mitay/ui/atoms/card'

type MenuImportDoneSectionProps = {
  summary: MenuImportSummary
  onRestart: () => void
}

function describeCategories({ newCategoryCount, existingCategoryCount }: MenuImportSummary) {
  const parts = [
    newCategoryCount > 0 && (newCategoryCount === 1 ? '1 categoría nueva' : `${newCategoryCount} categorías nuevas`),
    existingCategoryCount > 0 &&
      (existingCategoryCount === 1 ? '1 categoría que ya tenías' : `${existingCategoryCount} categorías que ya tenías`),
  ].filter(Boolean)
  return parts.join(' y ')
}

export function MenuImportDoneSection({ summary, onRestart }: MenuImportDoneSectionProps) {
  const dishes = summary.dishCount === 1 ? '1 plato' : `${summary.dishCount} platos`
  return (
    <section aria-labelledby="menu-import-done-title" className="mx-auto w-full max-w-xl">
      <Card role="status" className="flex flex-col items-center gap-6 px-6 py-10 text-center">
        <span aria-hidden className="bg-success/10 text-success flex size-16 items-center justify-center rounded-full">
          <CircleCheck className="size-8" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 id="menu-import-done-title" className="text-xl font-semibold">
            ¡Tu carta está lista!
          </h2>
          <p className="text-muted-foreground text-sm">
            Agregamos {dishes} en {describeCategories(summary)}. Ya puedes ponerles foto y marcarlos como agotados desde Mi carta.
          </p>
        </div>
        <div className="flex w-full flex-col-reverse gap-3 sm:w-auto sm:flex-row">
          <Button variant="outline" color="neutral" onClick={onRestart}>
            <FileUp aria-hidden />
            Subir otra carta
          </Button>
          <Button asChild>
            <Link href="/catalog">Ver mi carta</Link>
          </Button>
        </div>
      </Card>
    </section>
  )
}
