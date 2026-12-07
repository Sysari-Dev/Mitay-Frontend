'use client'

import type { ComponentProps } from 'react'
import { Search, X } from 'lucide-react'

import { Button } from '@mitay/ui/atoms/button'
import { Input } from '@mitay/ui/atoms/input'

type SearchInputProps = Omit<ComponentProps<'input'>, 'type' | 'value' | 'onChange'> & {
  value: string
  onValueChange: (value: string) => void
  'aria-label': string
}

function SearchInput({ value, onValueChange, ...props }: SearchInputProps) {
  return (
    <Input
      type="search"
      autoComplete="off"
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      startAddon={<Search aria-hidden className="size-4" />}
      endAddon={
        value && (
          <Button variant="ghost" color="neutral" size="icon-sm" aria-label="Limpiar búsqueda" onClick={() => onValueChange('')}>
            <X />
          </Button>
        )
      }
      {...props}
    />
  )
}

export { SearchInput, type SearchInputProps }
