import {
  CATEGORY_NAME_MAX_LENGTH,
  DISH_DESCRIPTION_MAX_LENGTH,
  DISH_NAME_MAX_LENGTH,
  DISH_PRICE_MAX_SOLES,
  MENU_PDF_MAX_PAGES,
  type MenuDraftCategoryIssue,
  type MenuDraftDishIssue,
  type MenuImportFailure,
} from '@mitay/core/catalog'
import { solesToCents } from '@mitay/core/shared-kernel'
import { formatPEN } from '@mitay/utils'

export const importFailureMessages: Record<MenuImportFailure, { title: string; description: string }> = {
  'invalid-file': {
    title: 'No pudimos usar este archivo',
    description: 'Solo leemos cartas en PDF. Exporta tu carta como PDF desde Canva o Word y vuelve a subirla.',
  },
  unreadable: {
    title: 'No pudimos leer este PDF',
    description: 'Puede estar dañado. Ábrelo en tu computadora para revisarlo y vuelve a subirlo.',
  },
  encrypted: {
    title: 'Este PDF tiene contraseña',
    description: 'Quítale la contraseña y vuelve a subirlo.',
  },
  'too-many-pages': {
    title: `Tu PDF tiene más de ${MENU_PDF_MAX_PAGES} páginas`,
    description: 'Sube un PDF que tenga solo las páginas de tu carta.',
  },
  'no-text': {
    title: 'Esta carta parece escaneada o es una foto',
    description:
      'Por ahora solo leemos PDF digitales, como los que se exportan desde Canva o Word. Súbela en ese formato o agrega tus platos a mano.',
  },
  'no-dishes': {
    title: 'No encontramos platos en este PDF',
    description: 'Revisa que cada plato tenga su nombre y su precio, o agrégalos a mano.',
  },
}

export const dishIssueMessages: Record<MenuDraftDishIssue, string> = {
  'missing-name': 'Escribe el nombre del plato',
  'name-too-long': `El nombre admite máximo ${DISH_NAME_MAX_LENGTH} caracteres`,
  'missing-price': 'Falta el precio',
  'price-too-high': `El precio máximo es ${formatPEN(solesToCents(DISH_PRICE_MAX_SOLES))}`,
  'description-too-long': `La descripción admite máximo ${DISH_DESCRIPTION_MAX_LENGTH} caracteres`,
  duplicated: 'Aparece más de una vez en el PDF',
  'already-in-catalog': 'Ya tienes un plato con este nombre en tu carta',
}

export const categoryIssueMessages: Record<MenuDraftCategoryIssue, string> = {
  'missing-name': 'Escribe el nombre de la categoría',
  'name-too-long': `Máximo ${CATEGORY_NAME_MAX_LENGTH} caracteres`,
}
