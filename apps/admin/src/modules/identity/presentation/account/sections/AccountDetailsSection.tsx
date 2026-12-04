import { Mail, ShieldCheck, UserRound } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@mitay/ui/atoms/card'

type AccountDetailsSectionProps = {
  fullName: string
  email: string
  roleLabel: string
}

export function AccountDetailsSection({ fullName, email, roleLabel }: AccountDetailsSectionProps) {
  const rows = [
    { label: 'Nombre', value: fullName, icon: UserRound },
    { label: 'Correo', value: email, icon: Mail },
    { label: 'Rol', value: roleLabel, icon: ShieldCheck },
  ]
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-1">
          <CardTitle>Datos de la cuenta</CardTitle>
          <CardDescription>Para cambiar tu nombre o correo, pídelo a otro administrador de Sysari.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <dl className="divide-border flex flex-col divide-y">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4">
              <dt className="text-muted-foreground text-sm sm:w-36 sm:shrink-0">{row.label}</dt>
              <dd className="flex min-w-0 items-center gap-2 text-sm font-medium">
                <row.icon aria-hidden className="text-muted-foreground size-4 shrink-0" />
                <span className="truncate">{row.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}
