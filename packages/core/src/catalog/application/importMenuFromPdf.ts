import type { MenuCategory } from '../domain/catalog'
import {
  countPdfTextCharacters,
  hasPdfSignature,
  MENU_PDF_MAX_PAGES,
  MENU_PDF_MIN_TEXT_LENGTH,
  parseMenuPages,
  validateMenuPdfFile,
  type MenuDraft,
  type MenuFileInfo,
  type PdfTextPage,
} from '../domain/menuImport'

export type MenuPdfReadFailure = 'unreadable' | 'encrypted' | 'too-many-pages'

export class MenuPdfReadError extends Error {
  readonly reason: MenuPdfReadFailure

  constructor(reason: MenuPdfReadFailure) {
    super(`Menu PDF could not be read: ${reason}`)
    this.name = 'MenuPdfReadError'
    this.reason = reason
  }
}

export type MenuPdfReadProgress = {
  page: number
  totalPages: number
}

export type MenuPdfReader = {
  read(
    data: Uint8Array,
    options: { maxPages: number; onProgress?: (progress: MenuPdfReadProgress) => void },
  ): Promise<PdfTextPage[]>
}

export type MenuImportFailure = 'invalid-file' | MenuPdfReadFailure | 'no-text' | 'no-dishes'

export type MenuImportResult =
  | { ok: true; draft: MenuDraft }
  | { ok: false; reason: MenuImportFailure; message?: string }

export type ImportMenuFromPdfInput = {
  reader: MenuPdfReader
  file: MenuFileInfo
  data: Uint8Array
  existingCategories?: readonly MenuCategory[]
  onProgress?: (progress: MenuPdfReadProgress) => void
}

export async function importMenuFromPdf({
  reader,
  file,
  data,
  existingCategories = [],
  onProgress,
}: ImportMenuFromPdfInput): Promise<MenuImportResult> {
  const fileError = validateMenuPdfFile(file)
  if (fileError) return { ok: false, reason: 'invalid-file', message: fileError }
  if (!hasPdfSignature(data)) {
    return { ok: false, reason: 'invalid-file', message: 'El archivo no es un PDF válido' }
  }
  let pages: PdfTextPage[]
  try {
    pages = await reader.read(data, { maxPages: MENU_PDF_MAX_PAGES, onProgress })
  } catch (error) {
    return { ok: false, reason: error instanceof MenuPdfReadError ? error.reason : 'unreadable' }
  }
  if (countPdfTextCharacters(pages) < MENU_PDF_MIN_TEXT_LENGTH) return { ok: false, reason: 'no-text' }
  const draft = parseMenuPages(pages, existingCategories)
  if (draft.dishes.length === 0) return { ok: false, reason: 'no-dishes' }
  return { ok: true, draft }
}
