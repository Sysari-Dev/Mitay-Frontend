import { describe, expect, it } from 'vitest'
import type { Dish, MenuCategory } from './catalog'
import {
  hasPdfSignature,
  MENU_PDF_MAX_BYTES,
  parseMenuPages,
  parsePriceText,
  summarizeMenuImport,
  toMenuImportCommand,
  validateMenuDraft,
  validateMenuPdfFile,
  type MenuDraft,
  type PdfTextFragment,
  type PdfTextPage,
} from './menuImport'

function fragment(text: string, top: number, options: { left?: number; fontSize?: number } = {}): PdfTextFragment {
  const fontSize = options.fontSize ?? 10
  return { text, top, left: options.left ?? 40, width: text.length * fontSize * 0.5, fontSize }
}

function asciiBytes(text: string): Uint8Array {
  return Uint8Array.from(text, (character) => character.charCodeAt(0))
}

function page(fragments: PdfTextFragment[], width = 600): PdfTextPage {
  return { width, fragments }
}

const existingCategories: MenuCategory[] = [
  { id: 'starters', name: 'Entradas', sortOrder: 0 },
  { id: 'drinks', name: 'Bebidas', sortOrder: 1 },
]

describe('validateMenuPdfFile', () => {
  it('accepts a PDF within the size limit', () => {
    expect(validateMenuPdfFile({ name: 'carta.pdf', type: 'application/pdf', size: 2048 })).toBeNull()
  })

  it('accepts a .pdf file when the browser reports no type', () => {
    expect(validateMenuPdfFile({ name: 'CARTA.PDF', type: '', size: 2048 })).toBeNull()
  })

  it('rejects files that are not PDF', () => {
    expect(validateMenuPdfFile({ name: 'carta.jpg', type: 'image/jpeg', size: 2048 })).toBe('Solo se aceptan archivos PDF')
  })

  it('rejects empty and oversized files', () => {
    expect(validateMenuPdfFile({ name: 'carta.pdf', type: 'application/pdf', size: 0 })).toBe('El archivo está vacío')
    expect(validateMenuPdfFile({ name: 'carta.pdf', type: 'application/pdf', size: MENU_PDF_MAX_BYTES + 1 })).toMatch(
      /el máximo es 10 MB/,
    )
  })
})

describe('hasPdfSignature', () => {
  it('detects the %PDF- header', () => {
    expect(hasPdfSignature(asciiBytes('%PDF-1.7\n...'))).toBe(true)
  })

  it('rejects a renamed file without the header', () => {
    expect(hasPdfSignature(asciiBytes('<html>no soy un pdf</html>'))).toBe(false)
  })
})

describe('parsePriceText', () => {
  it.each([
    ['S/ 25.00', 2500],
    ['S/.12', 1200],
    ['s/ 7,50', 750],
    ['18', 1800],
    ['4.5', 450],
  ])('reads %s as %i cents', (text, cents) => {
    expect(parsePriceText(text)).toBe(cents)
  })

  it.each(['Lomo saltado', '0', 'S/ ', '12345'])('ignores %s', (text) => {
    expect(parsePriceText(text)).toBeNull()
  })
})

describe('parseMenuPages', () => {
  it('extracts categories, dishes, prices and descriptions from a single-column menu', () => {
    const draft = parseMenuPages([
      page([
        fragment('La Picantería de Abancay', 20, { fontSize: 24 }),
        fragment('Pedidos al 987 654 321', 50),
        fragment('ENTRADAS', 80, { fontSize: 14 }),
        fragment('Papa a la huancaína', 100),
        fragment('S/ 12.00', 100, { left: 480 }),
        fragment('Papa amarilla con crema de ají amarillo', 112, { fontSize: 8 }),
        fragment('Ceviche de trucha ........ S/ 22.00', 130),
        fragment('PLATOS DE FONDO', 160, { fontSize: 14 }),
        fragment('Lomo saltado', 180),
        fragment('25.00', 180, { left: 480 }),
        fragment('www.picanteria.pe', 400),
      ]),
    ])
    expect(draft.categories.map((category) => category.name)).toEqual(['Entradas', 'Platos de fondo'])
    expect(draft.dishes).toEqual([
      {
        id: 'draft-dish-1',
        categoryId: 'draft-category-2',
        name: 'Papa a la huancaína',
        description: 'Papa amarilla con crema de ají amarillo',
        priceCents: 1200,
      },
      { id: 'draft-dish-2', categoryId: 'draft-category-2', name: 'Ceviche de trucha', description: '', priceCents: 2200 },
      { id: 'draft-dish-3', categoryId: 'draft-category-3', name: 'Lomo saltado', description: '', priceCents: 2500 },
    ])
  })

  it('reads an uppercase dish followed by its price on the next row as a dish, not a category', () => {
    const draft = parseMenuPages([
      page([fragment('SEGUNDOS', 10, { fontSize: 16 }), fragment('CUY CHACTADO', 30), fragment('S/ 45', 42)]),
    ])
    expect(draft.categories.map((category) => category.name)).toEqual(['Segundos'])
    expect(draft.dishes.map((dish) => [dish.name, dish.priceCents])).toEqual([['Cuy chactado', 4500]])
  })

  it('reads a two-column page column by column', () => {
    const draft = parseMenuPages([
      page([
        fragment('CALDOS', 10, { fontSize: 14 }),
        fragment('BEBIDAS', 10, { left: 340, fontSize: 14 }),
        fragment('Caldo de gallina', 30),
        fragment('15.00', 30, { left: 240 }),
        fragment('Chicha morada', 30, { left: 340 }),
        fragment('10.00', 30, { left: 540 }),
        fragment('Chairo apurimeño', 50),
        fragment('14.00', 50, { left: 240 }),
        fragment('Emoliente', 50, { left: 340 }),
        fragment('4.00', 50, { left: 540 }),
      ]),
    ])
    const namesByCategory = draft.categories.map((category) => [
      category.name,
      draft.dishes.filter((dish) => dish.categoryId === category.id).map((dish) => dish.name),
    ])
    expect(namesByCategory).toEqual([
      ['Caldos', ['Caldo de gallina', 'Chairo apurimeño']],
      ['Bebidas', ['Chicha morada', 'Emoliente']],
    ])
  })

  it('places dishes found before any heading in a fallback category', () => {
    const draft = parseMenuPages([page([fragment('Arroz con leche', 10), fragment('S/ 6.00', 10, { left: 480 })])])
    expect(draft.categories).toEqual([{ id: 'draft-category-1', name: 'Otros', targetCategoryId: null }])
  })

  it('links headings to existing categories ignoring case and accents', () => {
    const draft = parseMenuPages(
      [page([fragment('ENTRADAS', 10, { fontSize: 14 }), fragment('Rocoto relleno', 30), fragment('18.00', 30, { left: 480 })])],
      existingCategories,
    )
    expect(draft.categories[0]).toMatchObject({ name: 'Entradas', targetCategoryId: 'starters' })
  })

  it('merges a heading repeated on another page into one category', () => {
    const draft = parseMenuPages([
      page([fragment('BEBIDAS', 10, { fontSize: 14 }), fragment('Emoliente', 30), fragment('4.00', 30, { left: 480 })]),
      page([fragment('BEBIDAS', 10, { fontSize: 14 }), fragment('Inca Kola 1 L', 30), fragment('8.00', 30, { left: 480 })]),
    ])
    expect(draft.categories).toHaveLength(1)
    expect(draft.dishes.every((dish) => dish.categoryId === draft.categories[0]!.id)).toBe(true)
  })

  it('keeps a dish without price so the owner can complete it', () => {
    const draft = parseMenuPages([page([fragment('POSTRES', 10, { fontSize: 14 }), fragment('Mazamorra morada', 30)])])
    expect(draft.dishes.map((dish) => [dish.name, dish.priceCents])).toEqual([['Mazamorra morada', null]])
  })
})

const baseDish: Omit<Dish, 'id' | 'name'> = {
  categoryId: 'starters',
  description: null,
  priceCents: 1200,
  imageUrl: null,
  isAvailable: true,
  sortOrder: 0,
}

const reviewDraft: MenuDraft = {
  categories: [
    { id: 'c1', name: 'Entradas', targetCategoryId: 'starters' },
    { id: 'c2', name: 'Fondos', targetCategoryId: null },
    { id: 'c3', name: '', targetCategoryId: null },
  ],
  dishes: [
    { id: 'd1', categoryId: 'c1', name: 'Papa a la huancaína', description: '', priceCents: 1200 },
    { id: 'd2', categoryId: 'c2', name: 'Lomo saltado', description: 'Al wok', priceCents: null },
    { id: 'd3', categoryId: 'c2', name: 'Trucha frita', description: '', priceCents: 2400 },
    { id: 'd4', categoryId: 'c2', name: 'trucha FRITA', description: '', priceCents: 2400 },
  ],
}

describe('validateMenuDraft', () => {
  it('flags blocking errors and warnings per dish', () => {
    const validation = validateMenuDraft(reviewDraft, [{ ...baseDish, id: 'x', name: 'Papa a la Huancaina' }])
    expect(validation.dishIssues).toEqual({
      d1: ['already-in-catalog'],
      d2: ['missing-price'],
      d3: ['duplicated'],
      d4: ['duplicated'],
    })
    expect(validation.errorCount).toBe(1)
    expect(validation.warningCount).toBe(3)
    expect(validation.canConfirm).toBe(false)
  })

  it('requires a name only for new categories that have dishes', () => {
    const draft: MenuDraft = { ...reviewDraft, dishes: [...reviewDraft.dishes, { id: 'd5', categoryId: 'c3', name: 'Emoliente', description: '', priceCents: 400 }] }
    expect(validateMenuDraft(draft).categoryIssues).toEqual({ c3: 'missing-name' })
    expect(validateMenuDraft(reviewDraft).categoryIssues).toEqual({})
  })

  it('allows confirming when only warnings remain', () => {
    const draft: MenuDraft = {
      ...reviewDraft,
      dishes: reviewDraft.dishes.map((dish) => (dish.id === 'd2' ? { ...dish, priceCents: 2500 } : dish)),
    }
    expect(validateMenuDraft(draft).canConfirm).toBe(true)
  })

  it('does not allow confirming an empty draft', () => {
    expect(validateMenuDraft({ categories: [], dishes: [] }).canConfirm).toBe(false)
  })
})

describe('toMenuImportCommand and summarizeMenuImport', () => {
  it('groups dishes by category, uses existing names and skips empty categories', () => {
    const command = toMenuImportCommand(reviewDraft, existingCategories)
    expect(command.categories).toEqual([
      {
        existingCategoryId: 'starters',
        name: 'Entradas',
        dishes: [{ name: 'Papa a la huancaína', description: null, priceCents: 1200 }],
      },
      {
        existingCategoryId: null,
        name: 'Fondos',
        dishes: [
          { name: 'Trucha frita', description: null, priceCents: 2400 },
          { name: 'trucha FRITA', description: null, priceCents: 2400 },
        ],
      },
    ])
    expect(summarizeMenuImport(command)).toEqual({ dishCount: 3, newCategoryCount: 1, existingCategoryCount: 1 })
  })
})
