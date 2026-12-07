import type { LucideIcon } from 'lucide-react'

export type ChoiceOption<TValue extends string> = {
  value: TValue
  label: string
  description: string
  icon: LucideIcon
}

type ChoiceCardsProps<TValue extends string> = {
  legend: string
  name: string
  value: TValue
  options: ChoiceOption<TValue>[]
  onValueChange: (value: TValue) => void
}

export function ChoiceCards<TValue extends string>({ legend, name, value, options, onValueChange }: ChoiceCardsProps<TValue>) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-medium">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="group border-border bg-card hover:bg-muted/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:ring-ring flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 motion-reduce:transition-none"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onValueChange(option.value)}
              className="sr-only"
            />
            <option.icon aria-hidden className="text-muted-foreground group-has-[:checked]:text-primary mt-0.5 size-5 shrink-0" />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-sm font-medium">{option.label}</span>
              <span className="text-muted-foreground text-sm">{option.description}</span>
            </span>
            <span
              aria-hidden
              className="border-input group-has-[:checked]:border-primary mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2"
            >
              <span className="bg-primary size-2.5 rounded-full opacity-0 group-has-[:checked]:opacity-100" />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
