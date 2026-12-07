import type { CustomerSignInMethod } from '@mitay/core/administration'

export const signInMethodLabels: Record<CustomerSignInMethod, string> = {
  google: 'Google',
  email: 'Correo y contraseña',
}

export const UNKNOWN_DISTRICT_LABEL = 'Sin distrito'

export function formatDistrictName(districtName: string | null): string {
  return districtName ?? UNKNOWN_DISTRICT_LABEL
}
