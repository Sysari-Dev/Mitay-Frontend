'use client'

import Link from 'next/link'
import { CircleAlert, FileText, ListChecks, PencilLine, ScanSearch } from 'lucide-react'
import {
  MENU_PDF_ACCEPTED_TYPE,
  MENU_PDF_MAX_BYTES,
  MENU_PDF_MAX_PAGES,
  validateMenuPdfFile,
  type MenuImportFailure,
} from '@mitay/core/catalog'
import { formatMegabytes } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { Card } from '@mitay/ui/atoms/card'
import { FileDropzone } from '@mitay/ui/organisms/file-dropzone'
import { importFailureMessages } from '@/modules/catalog/presentation/catalog-import/menuImportMessages'

type MenuUploadSectionProps = {
  failure: { reason: MenuImportFailure; message?: string } | null
  onFileAccepted: (file: File) => void
}

const steps = [
  { icon: FileText, title: 'Sube tu carta', description: 'En PDF digital, como los que exportas desde Canva o Word.' },
  { icon: ScanSearch, title: 'La leemos por ti', description: 'Detectamos categorías, platos, descripciones y precios.' },
  { icon: ListChecks, title: 'Revisas y confirmas', description: 'Corrige lo que haga falta. Nada se guarda hasta que confirmes.' },
]

export function MenuUploadSection({ failure, onFileAccepted }: MenuUploadSectionProps) {
  const failureCopy = failure ? importFailureMessages[failure.reason] : null
  return (
    <section aria-labelledby="menu-upload-title" className="grid gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-4 lg:col-span-2">
        <h2 id="menu-upload-title" className="sr-only">
          Subir el PDF de tu carta
        </h2>
        {failureCopy && (
          <div role="alert" className="border-destructive/40 bg-destructive/5 flex items-start gap-3 rounded-xl border p-4">
            <CircleAlert aria-hidden className="text-destructive mt-0.5 size-5 shrink-0" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold">{failure?.message ?? failureCopy.title}</p>
              <p className="text-muted-foreground text-sm">{failureCopy.description}</p>
            </div>
          </div>
        )}
        <FileDropzone
          title="Sube tu carta en PDF"
          hint={`Solo PDF digital · hasta ${formatMegabytes(MENU_PDF_MAX_BYTES)} y ${MENU_PDF_MAX_PAGES} páginas. Todo se procesa en tu dispositivo.`}
          accept={[MENU_PDF_ACCEPTED_TYPE, '.pdf']}
          validate={(file) => validateMenuPdfFile({ name: file.name, type: file.type, size: file.size })}
          onFileAccepted={onFileAccepted}
        />
      </div>
      <aside aria-labelledby="menu-upload-steps" className="flex flex-col gap-4">
        <Card className="flex flex-col gap-4 p-5">
          <h2 id="menu-upload-steps" className="text-base font-semibold">
            Cómo funciona
          </h2>
          <ol className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-3">
                <span className="bg-muted text-foreground flex size-9 shrink-0 items-center justify-center rounded-full">
                  <step.icon aria-hidden className="size-4" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-medium">
                    {index + 1}. {step.title}
                  </p>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
        <Card className="flex flex-col gap-3 p-5">
          <p className="text-sm">
            <span className="font-medium">¿Tu carta es una foto o está escaneada?</span>{' '}
            <span className="text-muted-foreground">Por ahora no podemos leerla; agrega tus platos uno por uno.</span>
          </p>
          <Button asChild variant="outline" color="neutral" className="self-start">
            <Link href="/catalog/dishes/new">
              <PencilLine aria-hidden />
              Agregar a mano
            </Link>
          </Button>
        </Card>
      </aside>
    </section>
  )
}
