import { formatMegabytes, megabytesToBytes } from '../../shared-kernel/imageFile'
import { solesToCents, type Cents } from '../../shared-kernel/money'
import { CATEGORY_NAME_MAX_LENGTH, normalizeForSearch, type Dish, type MenuCategory } from './catalog'
import { DISH_DESCRIPTION_MAX_LENGTH, DISH_NAME_MAX_LENGTH, DISH_PRICE_MAX_SOLES } from './dishForm'

export const MENU_PDF_MAX_BYTES = megabytesToBytes(10)
export const MENU_PDF_MAX_PAGES = 20
export const MENU_PDF_ACCEPTED_TYPE = 'application/pdf'
export const MENU_PDF_MIN_TEXT_LENGTH = 20
export const UNCATEGORIZED_DRAFT_NAME = 'Otros'

export type MenuFileInfo = {
  name: string
  type: string
  size: number
}

export type PdfTextFragment = {
  text: string
  left: number
  top: number
  width: number
  fontSize: number
}

export type PdfTextPage = {
  width: number
  fragments: PdfTextFragment[]
}

export type MenuDraftCategory = {
  id: string
  name: string
  targetCategoryId: string | null
}

export type MenuDraftDish = {
  id: string
  categoryId: string
  name: string
  description: string
  priceCents: Cents | null
}

export type MenuDraft = {
  categories: MenuDraftCategory[]
  dishes: MenuDraftDish[]
}

export type MenuDraftDishIssue =
  | 'missing-name'
  | 'name-too-long'
  | 'missing-price'
  | 'price-too-high'
  | 'description-too-long'
  | 'duplicated'
  | 'already-in-catalog'

export type MenuDraftCategoryIssue = 'missing-name' | 'name-too-long'

export type MenuDraftValidation = {
  dishIssues: Record<string, MenuDraftDishIssue[]>
  categoryIssues: Record<string, MenuDraftCategoryIssue>
  errorCount: number
  warningCount: number
  canConfirm: boolean
}

export type MenuImportCommand = {
  categories: {
    existingCategoryId: string | null
    name: string
    dishes: { name: string; description: string | null; priceCents: Cents }[]
  }[]
}

export type MenuImportSummary = {
  dishCount: number
  newCategoryCount: number
  existingCategoryCount: number
}

type TextEntry = {
  text: string
  priceCents: Cents | null
  fontSize: number
  order: [number, number, number]
}

const DISH_WARNING_ISSUES: readonly MenuDraftDishIssue[] = ['duplicated', 'already-in-catalog']
const PDF_SIGNATURE = '%PDF-'
const PDF_SIGNATURE_SEARCH_BYTES = 1024
const PRICE_ONLY_PATTERN = /^(?:s\/\.?\s*)?(\d{1,4}(?:[.,]\d{1,2})?)$/i
const TRAILING_PRICE_PATTERN = /\s+(s\/\.?\s*\d{1,4}(?:[.,]\d{1,2})?|\d{1,4}[.,]\d{2})$/i
const LEADER_PATTERN = /[.·_…-]{3,}/g
const PHONE_PATTERN = /\b9\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/
const URL_OR_EMAIL_PATTERN = /(https?:\/\/|www\.|@|\.com\b|\.pe\b)/i
const PAGE_NUMBER_PATTERN = /^(p[aá]g(ina)?\.?|page)\s*\d+/i
const SAME_ROW_TOLERANCE = 0.5
const WORD_GAP_FACTOR = 1.5
const SPACE_GAP_FACTOR = 0.15
const HEADING_FONT_FACTOR = 1.2
const SMALLER_FONT_FACTOR = 0.95
const HEADING_MAX_LENGTH = 40
const DESCRIPTION_MIN_LENGTH = 36
const TWO_COLUMN_ROW_RATIO = 0.25
const PRICED_LAYOUT_MIN_DISHES = 3

export function validateMenuPdfFile(file: MenuFileInfo): string | null {
  const isPdf = file.type === MENU_PDF_ACCEPTED_TYPE || (file.type === '' && /\.pdf$/i.test(file.name))
  if (!isPdf) return 'Solo se aceptan archivos PDF'
  if (file.size === 0) return 'El archivo está vacío'
  if (file.size > MENU_PDF_MAX_BYTES) {
    return `El PDF pesa ${formatMegabytes(file.size)}; el máximo es ${formatMegabytes(MENU_PDF_MAX_BYTES)}`
  }
  return null
}

export function hasPdfSignature(bytes: Uint8Array): boolean {
  const header = String.fromCharCode(...bytes.subarray(0, PDF_SIGNATURE_SEARCH_BYTES))
  return header.includes(PDF_SIGNATURE)
}

export function countPdfTextCharacters(pages: readonly PdfTextPage[]): number {
  return pages.reduce(
    (total, page) => total + page.fragments.reduce((sum, fragment) => sum + fragment.text.trim().length, 0),
    0,
  )
}

export function parsePriceText(text: string): Cents | null {
  const match = PRICE_ONLY_PATTERN.exec(text.trim())
  if (!match) return null
  const soles = Number(match[1]!.replace(',', '.'))
  if (!Number.isFinite(soles) || soles <= 0) return null
  return solesToCents(soles)
}

function cleanText(text: string): string {
  return text.replace(LEADER_PATTERN, ' ').replace(/\s+/g, ' ').trim()
}

function splitTrailingPrice(text: string): { text: string; priceCents: Cents | null } {
  const match = TRAILING_PRICE_PATTERN.exec(text)
  if (!match) return { text, priceCents: null }
  return { text: text.slice(0, match.index).trim(), priceCents: parsePriceText(match[1]!) }
}

function isAllUpperCase(text: string): boolean {
  const letters = text.replace(/[^\p{L}]/gu, '')
  return letters.length >= 3 && letters === letters.toLocaleUpperCase('es-PE') && letters !== letters.toLocaleLowerCase('es-PE')
}

function toSentenceCase(text: string): string {
  if (!isAllUpperCase(text)) return text
  const lower = text.toLocaleLowerCase('es-PE')
  return lower.charAt(0).toLocaleUpperCase('es-PE') + lower.slice(1)
}

function isNoise(text: string): boolean {
  if (text.replace(/[^\p{L}]/gu, '').length < 2) return true
  return PHONE_PATTERN.test(text) || URL_OR_EMAIL_PATTERN.test(text) || PAGE_NUMBER_PATTERN.test(text)
}

function median(values: readonly number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((first, second) => first - second)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[middle - 1]! + sorted[middle]!) / 2 : sorted[middle]!
}

function groupIntoRows(fragments: readonly PdfTextFragment[]): PdfTextFragment[][] {
  const sorted = fragments
    .filter((fragment) => fragment.text.trim() !== '')
    .sort((first, second) => first.top - second.top || first.left - second.left)
  const rows: { top: number; fontSize: number; fragments: PdfTextFragment[] }[] = []
  for (const fragment of sorted) {
    const row = rows.at(-1)
    const tolerance = Math.max(row?.fontSize ?? 0, fragment.fontSize) * SAME_ROW_TOLERANCE
    if (row && Math.abs(fragment.top - row.top) <= tolerance) {
      row.fragments.push(fragment)
      row.fontSize = Math.max(row.fontSize, fragment.fontSize)
    } else {
      rows.push({ top: fragment.top, fontSize: fragment.fontSize, fragments: [fragment] })
    }
  }
  return rows.map((row) => row.fragments.sort((first, second) => first.left - second.left))
}

type RowSegment = { text: string; left: number; top: number; fontSize: number }

function splitRowIntoSegments(row: readonly PdfTextFragment[]): RowSegment[] {
  const segments: (RowSegment & { right: number })[] = []
  for (const fragment of row) {
    const current = segments.at(-1)
    const gap = current ? fragment.left - current.right : Number.POSITIVE_INFINITY
    const fontSize = Math.max(current?.fontSize ?? 0, fragment.fontSize)
    if (current && gap <= fontSize * WORD_GAP_FACTOR) {
      const needsSpace = gap > fontSize * SPACE_GAP_FACTOR && !current.text.endsWith(' ') && !fragment.text.startsWith(' ')
      current.text += (needsSpace ? ' ' : '') + fragment.text
      current.right = fragment.left + fragment.width
      current.fontSize = fontSize
    } else {
      segments.push({
        text: fragment.text,
        left: fragment.left,
        right: fragment.left + fragment.width,
        top: fragment.top,
        fontSize: fragment.fontSize,
      })
    }
  }
  return segments
    .map((segment) => ({ text: cleanText(segment.text), left: segment.left, top: segment.top, fontSize: segment.fontSize }))
    .filter((segment) => segment.text !== '')
}

type PositionedEntry = { text: string; priceCents: Cents | null; left: number; top: number; fontSize: number }

function mergeRowPrices(segments: readonly RowSegment[]): PositionedEntry[] {
  const entries: PositionedEntry[] = []
  for (const segment of segments) {
    const price = parsePriceText(segment.text)
    const previous = entries.at(-1)
    if (price !== null && previous && previous.text !== '' && previous.priceCents === null) {
      previous.priceCents = price
      continue
    }
    if (price !== null) {
      entries.push({ text: '', priceCents: price, left: segment.left, top: segment.top, fontSize: segment.fontSize })
      continue
    }
    const split = splitTrailingPrice(segment.text)
    entries.push({ text: split.text, priceCents: split.priceCents, left: segment.left, top: segment.top, fontSize: segment.fontSize })
  }
  return entries
}

function pageEntries(page: PdfTextPage, pageIndex: number): TextEntry[] {
  const rows = groupIntoRows(page.fragments).map((row) => mergeRowPrices(splitRowIntoSegments(row)))
  const middle = page.width / 2
  const textRows = rows.filter((row) => row.some((entry) => entry.text !== ''))
  const twoColumnRows = textRows.filter(
    (row) => row.some((entry) => entry.left < middle) && row.some((entry) => entry.left >= middle && entry.text !== ''),
  ).length
  const isTwoColumn = page.width > 0 && textRows.length > 0 && twoColumnRows / textRows.length >= TWO_COLUMN_ROW_RATIO
  return rows.flat().map((entry) => ({
    text: entry.text,
    priceCents: entry.priceCents,
    fontSize: entry.fontSize,
    order: [pageIndex, isTwoColumn && entry.left >= middle ? 1 : 0, entry.top],
  }))
}

function compareOrder(first: TextEntry, second: TextEntry): number {
  return first.order[0] - second.order[0] || first.order[1] - second.order[1] || first.order[2] - second.order[2]
}

function isSameFlow(first: TextEntry, second: TextEntry | undefined): boolean {
  return second !== undefined && first.order[0] === second.order[0] && first.order[1] === second.order[1]
}

export function parseMenuPages(pages: readonly PdfTextPage[], existingCategories: readonly MenuCategory[] = []): MenuDraft {
  const entries = pages
    .flatMap((page, index) => pageEntries(page, index))
    .filter((entry) => entry.text === '' || !isNoise(entry.text))
    .sort(compareOrder)
  const pricedFontSizes = entries.filter((entry) => entry.priceCents !== null && entry.text !== '').map((entry) => entry.fontSize)
  const bodyFontSize = median(pricedFontSizes.length > 0 ? pricedFontSizes : entries.map((entry) => entry.fontSize))
  const hasPricedLayout = pricedFontSizes.length >= PRICED_LAYOUT_MIN_DISHES
  const categories: MenuDraftCategory[] = []
  const dishes: MenuDraftDish[] = []
  const dishFontSizes = new Map<string, number>()
  const state: { categoryId: string | null; lastDish: MenuDraftDish | null } = { categoryId: null, lastDish: null }

  function ensureCategory(name: string): string {
    const normalized = normalizeForSearch(name)
    const existing = categories.find((category) => normalizeForSearch(category.name) === normalized)
    if (existing) return existing.id
    const target = existingCategories.find((category) => normalizeForSearch(category.name) === normalized)
    const category = { id: `draft-category-${categories.length + 1}`, name, targetCategoryId: target?.id ?? null }
    categories.push(category)
    return category.id
  }

  function addDish(name: string, priceCents: Cents | null, fontSize: number) {
    const categoryId = state.categoryId ?? ensureCategory(UNCATEGORIZED_DRAFT_NAME)
    state.categoryId = categoryId
    const dish = { id: `draft-dish-${dishes.length + 1}`, categoryId, name: toSentenceCase(name), description: '', priceCents }
    dishes.push(dish)
    dishFontSizes.set(dish.id, fontSize)
    state.lastDish = dish
  }

  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index]!
    const next = entries[index + 1]
    const nextIsLonePrice = isSameFlow(entry, next) && next!.text === '' && next!.priceCents !== null
    if (entry.text === '') {
      if (state.lastDish && state.lastDish.priceCents === null) state.lastDish.priceCents = entry.priceCents
      continue
    }
    if (entry.priceCents !== null) {
      addDish(entry.text, entry.priceCents, entry.fontSize)
      continue
    }
    if (nextIsLonePrice) {
      addDish(entry.text, next!.priceCents, entry.fontSize)
      index += 1
      continue
    }
    const isHeading =
      entry.fontSize >= bodyFontSize * HEADING_FONT_FACTOR ||
      (isAllUpperCase(entry.text) && entry.text.length <= HEADING_MAX_LENGTH && !/[.,;:]$/.test(entry.text))
    if (isHeading) {
      state.categoryId = ensureCategory(toSentenceCase(entry.text))
      state.lastDish = null
      continue
    }
    const previousDish = state.lastDish
    const previousFontSize = previousDish ? dishFontSizes.get(previousDish.id)! : 0
    const looksLikeDescription =
      previousDish !== null &&
      ((hasPricedLayout && previousDish.priceCents !== null) ||
        entry.fontSize < previousFontSize * SMALLER_FONT_FACTOR ||
        /^\p{Ll}/u.test(entry.text) ||
        entry.text.length >= DESCRIPTION_MIN_LENGTH ||
        previousDish.description !== '')
    if (looksLikeDescription) {
      previousDish.description = previousDish.description ? `${previousDish.description} ${entry.text}` : entry.text
      continue
    }
    addDish(entry.text, null, entry.fontSize)
  }

  const usedCategoryIds = new Set(dishes.map((dish) => dish.categoryId))
  return { categories: categories.filter((category) => usedCategoryIds.has(category.id)), dishes }
}

export function isDishIssueBlocking(issue: MenuDraftDishIssue): boolean {
  return !DISH_WARNING_ISSUES.includes(issue)
}

export function validateMenuDraft(draft: MenuDraft, existingDishes: readonly Dish[] = []): MenuDraftValidation {
  const existingNames = new Set(existingDishes.map((dish) => normalizeForSearch(dish.name)))
  const nameCounts = new Map<string, number>()
  for (const dish of draft.dishes) {
    const name = normalizeForSearch(dish.name)
    if (name) nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1)
  }
  const dishIssues: Record<string, MenuDraftDishIssue[]> = {}
  let errorCount = 0
  let warningCount = 0
  for (const dish of draft.dishes) {
    const issues: MenuDraftDishIssue[] = []
    const name = dish.name.trim()
    const normalized = normalizeForSearch(name)
    if (name.length < 2) issues.push('missing-name')
    if (name.length > DISH_NAME_MAX_LENGTH) issues.push('name-too-long')
    if (dish.priceCents === null || dish.priceCents <= 0) issues.push('missing-price')
    if (dish.priceCents !== null && dish.priceCents > solesToCents(DISH_PRICE_MAX_SOLES)) issues.push('price-too-high')
    if (dish.description.trim().length > DISH_DESCRIPTION_MAX_LENGTH) issues.push('description-too-long')
    if (normalized && (nameCounts.get(normalized) ?? 0) > 1) issues.push('duplicated')
    if (normalized && existingNames.has(normalized)) issues.push('already-in-catalog')
    if (issues.length > 0) dishIssues[dish.id] = issues
    errorCount += issues.filter(isDishIssueBlocking).length > 0 ? 1 : 0
    warningCount += issues.some((issue) => !isDishIssueBlocking(issue)) ? 1 : 0
  }
  const categoryIssues: Record<string, MenuDraftCategoryIssue> = {}
  const usedCategoryIds = new Set(draft.dishes.map((dish) => dish.categoryId))
  for (const category of draft.categories) {
    if (category.targetCategoryId !== null || !usedCategoryIds.has(category.id)) continue
    const name = category.name.trim()
    if (name.length < 2) categoryIssues[category.id] = 'missing-name'
    else if (name.length > CATEGORY_NAME_MAX_LENGTH) categoryIssues[category.id] = 'name-too-long'
  }
  errorCount += Object.keys(categoryIssues).length
  return { dishIssues, categoryIssues, errorCount, warningCount, canConfirm: errorCount === 0 && draft.dishes.length > 0 }
}

export function toMenuImportCommand(draft: MenuDraft, existingCategories: readonly MenuCategory[] = []): MenuImportCommand {
  return {
    categories: draft.categories
      .map((category) => {
        const target = existingCategories.find((existing) => existing.id === category.targetCategoryId)
        return {
          existingCategoryId: category.targetCategoryId,
          name: target?.name ?? category.name.trim(),
          dishes: draft.dishes
            .filter((dish) => dish.categoryId === category.id && dish.priceCents !== null)
            .map((dish) => ({
              name: dish.name.trim(),
              description: dish.description.trim() || null,
              priceCents: dish.priceCents as Cents,
            })),
        }
      })
      .filter((category) => category.dishes.length > 0),
  }
}

export function summarizeMenuImport(command: MenuImportCommand): MenuImportSummary {
  const newCategories = new Set(
    command.categories.filter((category) => category.existingCategoryId === null).map((category) => normalizeForSearch(category.name)),
  )
  const existingCategories = new Set(
    command.categories.flatMap((category) => (category.existingCategoryId ? [category.existingCategoryId] : [])),
  )
  return {
    dishCount: command.categories.reduce((total, category) => total + category.dishes.length, 0),
    newCategoryCount: newCategories.size,
    existingCategoryCount: existingCategories.size,
  }
}
