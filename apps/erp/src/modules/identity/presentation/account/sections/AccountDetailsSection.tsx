import { KeyRound, Mail } from 'lucide-react'
import type { Account } from '@mitay/core/identity'
import { Card, CardContent, CardHeader, CardTitle } from '@mitay/ui/atoms/card'
import { Skeleton } from '@mitay/ui/atoms/skeleton'

const providerLabels: Record<Account['provider'], string> = {
  password: 'Correo y contraseña',
  google: 'Cuenta de Google',
}

export function AccountDetailsSection({ account }: { account?: Account }) {
  const rows = account
    ? [
        { label: 'Nombre', value: account.fullName },
        { label: 'Correo', value: account.email, icon: Mail },
        { label: 'Ingresas con', value: providerLabels[account.provider], icon: KeyRound },
      ]
    : null
  return (
    <Card>
      <CardHeader>
        <CardTitle>Datos de la cuenta</CardTitle>
      </CardHeader>
      <CardContent>
        {rows ? (
          <dl className="divide-border flex flex-col divide-y">
            {rows.map((row) => (
              <div key={row.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4">
                <dt className="text-muted-foreground text-sm sm:w-36 sm:shrink-0">{row.label}</dt>
                <dd className="flex min-w-0 items-center gap-2 text-sm font-medium">
                  {row.icon && <row.icon aria-hidden className="text-muted-foreground size-4 shrink-0" />}
                  <span className="truncate">{row.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-5 w-full max-w-sm" />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
