export type ViewMode = 'list' | 'grid'

export const DEFAULT_VIEW_MODE: ViewMode = 'grid'
export const CATALOG_VIEW_MODE_COOKIE = 'mitay-catalog-view-mode'
export const MENU_IMPORT_VIEW_MODE_COOKIE = 'mitay-menu-import-view-mode'
export const VIEW_MODE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365

export function parseViewMode(value: string | undefined): ViewMode {
  return value === 'list' || value === 'grid' ? value : DEFAULT_VIEW_MODE
}
