import { Check, Circle } from 'lucide-react'
import { getPasswordChecks, PASSWORD_MIN_LENGTH, type PasswordRuleId } from '@mitay/core/identity'
import { cn } from '@mitay/ui/lib/utils'

const ruleLabels: Record<PasswordRuleId, string> = {
  length: `${PASSWORD_MIN_LENGTH} caracteres o más`,
  letter: 'Al menos una letra',
  number: 'Al menos un número',
}

export function PasswordChecklist({ password, id }: { password: string; id?: string }) {
  const checks = getPasswordChecks(password)
  return (
    <ul id={id} aria-label="Requisitos de la contraseña" className="flex flex-col gap-1 text-xs sm:flex-row sm:flex-wrap sm:gap-x-4">
      {(Object.keys(ruleLabels) as PasswordRuleId[]).map((rule) => (
        <li key={rule} className={cn('flex items-center gap-1.5', checks[rule] ? 'text-foreground' : 'text-muted-foreground')}>
          {checks[rule] ? (
            <Check aria-hidden className="text-success size-3.5" />
          ) : (
            <Circle aria-hidden className="size-3.5" />
          )}
          {ruleLabels[rule]}
          <span className="sr-only">{checks[rule] ? '(cumplido)' : '(pendiente)'}</span>
        </li>
      ))}
    </ul>
  )
}
