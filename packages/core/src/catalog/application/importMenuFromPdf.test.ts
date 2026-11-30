import { describe, expect, it, vi } from 'vitest'
import type { PdfTextPage } from '../domain/menuImport'
import { importMenuFromPdf, MenuPdfReadError, type MenuPdfReader } from './importMenuFromPdf'

function asciiBytes(text: string): Uint8Array {
  return Uint8Array.from(text, (character) => character.charCodeAt(0))
}

const pdfBytes = asciiBytes('%PDF-1.7\n')
const pdfFile = { name: 'carta.pdf', type: 'application/pdf', size: 4096 }

const menuPages: PdfTextPage[] = [
  {
    width: 600,
    fragments: [
      { text: 'ENTRADAS', left: 40, top: 10, width: 60, fontSize: 14 },
      { text: 'Papa a la huancaína', left: 40, top: 30, width: 100, fontSize: 10 },
      { text: 'S/ 12.00', left: 480, top: 30, width: 40, fontSize: 10 },
    ],
  },
]

function readerReturning(pages: PdfTextPage[]): MenuPdfReader {
  return { read: vi.fn(async () => pages) }
}

function readerFailingWith(error: unknown): MenuPdfReader {
  return {
    read: vi.fn(async () => {
      throw error
    }),
  }
}

describe('importMenuFromPdf', () => {
  it('returns the draft read from the PDF', async () => {
    const reader = readerReturning(menuPages)
    const onProgress = vi.fn()
    const result = await importMenuFromPdf({ reader, file: pdfFile, data: pdfBytes, onProgress })
    expect(result.ok && result.draft.dishes.map((dish) => dish.name)).toEqual(['Papa a la huancaína'])
    expect(reader.read).toHaveBeenCalledWith(pdfBytes, { maxPages: 20, onProgress })
  })

  it('rejects a non-PDF file without reading it', async () => {
    const reader = readerReturning(menuPages)
    const result = await importMenuFromPdf({ reader, file: { ...pdfFile, type: 'image/png' }, data: pdfBytes })
    expect(result).toEqual({ ok: false, reason: 'invalid-file', message: 'Solo se aceptan archivos PDF' })
    expect(reader.read).not.toHaveBeenCalled()
  })

  it('rejects a renamed file without the PDF signature', async () => {
    const result = await importMenuFromPdf({
      reader: readerReturning(menuPages),
      file: pdfFile,
      data: asciiBytes('hola'),
    })
    expect(result).toEqual({ ok: false, reason: 'invalid-file', message: 'El archivo no es un PDF válido' })
  })

  it('passes through known read failures', async () => {
    const result = await importMenuFromPdf({ reader: readerFailingWith(new MenuPdfReadError('encrypted')), file: pdfFile, data: pdfBytes })
    expect(result).toEqual({ ok: false, reason: 'encrypted' })
  })

  it('treats unexpected reader errors as unreadable', async () => {
    const result = await importMenuFromPdf({ reader: readerFailingWith(new Error('boom')), file: pdfFile, data: pdfBytes })
    expect(result).toEqual({ ok: false, reason: 'unreadable' })
  })

  it('detects a scanned PDF without a text layer', async () => {
    const result = await importMenuFromPdf({ reader: readerReturning([{ width: 600, fragments: [] }]), file: pdfFile, data: pdfBytes })
    expect(result).toEqual({ ok: false, reason: 'no-text' })
  })

  it('reports when text exists but no dishes were found', async () => {
    const pages: PdfTextPage[] = [
      {
        width: 600,
        fragments: [
          { text: 'Pedidos al 987 654 321', left: 40, top: 10, width: 200, fontSize: 10 },
          { text: 'Síguenos en www.picanteria.pe', left: 40, top: 30, width: 200, fontSize: 10 },
        ],
      },
    ]
    const result = await importMenuFromPdf({ reader: readerReturning(pages), file: pdfFile, data: pdfBytes })
    expect(result).toEqual({ ok: false, reason: 'no-dishes' })
  })
})
