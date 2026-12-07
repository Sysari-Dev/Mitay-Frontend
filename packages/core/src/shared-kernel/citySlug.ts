import { z } from 'zod'

export const CITY_SLUG_MAX_LENGTH = 40

const CITY_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function toCitySlug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, CITY_SLUG_MAX_LENGTH)
    .replace(/-+$/, '')
}

export const citySlugSchema = z
  .string()
  .trim()
  .min(1, 'Escribe la dirección web de la ciudad')
  .max(CITY_SLUG_MAX_LENGTH, `Máximo ${CITY_SLUG_MAX_LENGTH} caracteres`)
  .regex(CITY_SLUG_PATTERN, 'Usa solo minúsculas sin tildes, números y guiones; por ejemplo: san-jeronimo')
