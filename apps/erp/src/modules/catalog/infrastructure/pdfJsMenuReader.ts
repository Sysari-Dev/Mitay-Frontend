import { MenuPdfReadError, type MenuPdfReader, type PdfTextFragment, type PdfTextPage } from '@mitay/core/catalog'

type PdfJs = typeof import('pdfjs-dist')

let pdfJsPromise: Promise<PdfJs> | null = null

function loadPdfJs(): Promise<PdfJs> {
  pdfJsPromise ??= import('pdfjs-dist').then((pdfJs) => {
    if (!pdfJs.GlobalWorkerOptions.workerPort) {
      pdfJs.GlobalWorkerOptions.workerPort = new Worker(new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url), {
        type: 'module',
      })
    }
    return pdfJs
  })
  return pdfJsPromise
}

function toReadError(pdfJs: PdfJs, error: unknown): unknown {
  if (error instanceof MenuPdfReadError) return error
  if (error instanceof pdfJs.PasswordException) return new MenuPdfReadError('encrypted')
  return new MenuPdfReadError('unreadable')
}

export const pdfJsMenuReader: MenuPdfReader = {
  async read(data, { maxPages, onProgress }) {
    const pdfJs = await loadPdfJs()
    const loadingTask = pdfJs.getDocument({ data })
    try {
      const document = await loadingTask.promise
      if (document.numPages > maxPages) throw new MenuPdfReadError('too-many-pages')
      const pages: PdfTextPage[] = []
      for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
        onProgress?.({ page: pageNumber, totalPages: document.numPages })
        const page = await document.getPage(pageNumber)
        const viewport = page.getViewport({ scale: 1 })
        const content = await page.getTextContent()
        const fragments: PdfTextFragment[] = []
        for (const item of content.items) {
          if (!('str' in item) || item.str.trim() === '') continue
          const transform = pdfJs.Util.transform(viewport.transform, item.transform)
          fragments.push({
            text: item.str,
            left: transform[4],
            top: transform[5],
            width: item.width,
            fontSize: Math.hypot(transform[2], transform[3]),
          })
        }
        pages.push({ width: viewport.width, fragments })
        page.cleanup()
      }
      return pages
    } catch (error) {
      throw toReadError(pdfJs, error)
    } finally {
      await loadingTask.destroy()
    }
  },
}
