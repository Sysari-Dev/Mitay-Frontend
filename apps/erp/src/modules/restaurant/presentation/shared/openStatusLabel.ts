import type { RestaurantOpenState, RestaurantOpenStatus } from '@mitay/core/restaurant'

export function getOpenStatusLabel({ state, changesAt }: RestaurantOpenStatus): string {
  if (state === 'paused') return 'Cerrado temporalmente'
  if (state === 'open') return changesAt ? `Abierto · cierra ${changesAt}` : 'Abierto ahora'
  return changesAt ? `Cerrado · abre ${changesAt}` : 'Cerrado por hoy'
}

export const openStateDotClassNames: Record<RestaurantOpenState, string> = {
  open: 'bg-success',
  closed: 'bg-muted-foreground',
  paused: 'bg-warning',
}
