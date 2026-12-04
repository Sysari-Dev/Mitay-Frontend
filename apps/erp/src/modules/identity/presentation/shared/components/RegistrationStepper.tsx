import { cn } from '@mitay/ui/lib/utils'

const REGISTRATION_FLOW_LABELS = ['Tu restaurante', 'Tu cuenta', 'Verifica tu correo'] as const

export const VERIFICATION_STEP_INDEX = REGISTRATION_FLOW_LABELS.length - 1

type RegistrationStepperProps = {
  currentIndex: number
}

export function RegistrationStepper({ currentIndex }: RegistrationStepperProps) {
  return (
    <ol aria-label="Pasos del registro" className="grid grid-cols-3 gap-2">
      {REGISTRATION_FLOW_LABELS.map((label, index) => (
        <li key={label} aria-current={index === currentIndex ? 'step' : undefined} className="flex flex-col gap-2">
          <span
            aria-hidden
            className={cn(
              'h-1 rounded-full transition-colors duration-300 motion-reduce:transition-none',
              index <= currentIndex ? 'bg-primary' : 'bg-muted',
            )}
          />
          <span className={cn('text-xs', index === currentIndex ? 'text-foreground font-semibold' : 'text-muted-foreground')}>
            <span className="sr-only">
              Paso {index + 1} de {REGISTRATION_FLOW_LABELS.length}:{' '}
            </span>
            {label}
            {index < currentIndex && <span className="sr-only"> (completado)</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}
