'use client'

import { useId, useState, type DragEvent, type ReactNode } from 'react'
import { CircleAlert, FileUp } from 'lucide-react'

import { cn } from '@mitay/ui/lib/utils'

type FileDropzoneProps = {
  title: string
  hint: string
  accept: readonly string[]
  onFileAccepted: (file: File) => void
  validate?: (file: File) => string | null
  icon?: ReactNode
  disabled?: boolean
  className?: string
}

function FileDropzone({
  title,
  hint,
  accept,
  onFileAccepted,
  validate,
  icon = <FileUp />,
  disabled = false,
  className,
}: FileDropzoneProps) {
  const inputId = useId()
  const messageId = `${inputId}-message`
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleFile(file: File | undefined) {
    if (!file || disabled) return
    const validationError = validate?.(file) ?? null
    setError(validationError)
    if (!validationError) onFileAccepted(file)
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDragging(false)
    if (event.dataTransfer.files.length > 1) {
      setError('Sube un solo archivo a la vez')
      return
    }
    handleFile(event.dataTransfer.files[0])
  }

  return (
    <div data-slot="file-dropzone" className={cn('flex flex-col gap-2', className)}>
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault()
          if (!disabled) setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'border-input hover:border-primary/60 hover:bg-primary/5 flex min-h-56 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors duration-200 has-focus-visible:border-primary has-focus-visible:ring-3 has-focus-visible:ring-primary/15 motion-reduce:transition-none',
          isDragging && 'border-primary bg-primary/5',
          error && 'border-destructive',
          disabled && 'pointer-events-none opacity-60',
        )}
      >
        <input
          id={inputId}
          type="file"
          accept={accept.join(',')}
          disabled={disabled}
          aria-describedby={messageId}
          aria-invalid={error ? true : undefined}
          className="sr-only"
          onChange={(event) => {
            handleFile(event.target.files?.[0])
            event.target.value = ''
          }}
        />
        <span aria-hidden className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-full [&_svg]:size-7">
          {icon}
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-foreground text-base font-semibold">{title}</span>
          <span className="text-muted-foreground text-sm">
            Arrástralo aquí o <span className="text-primary font-medium underline-offset-4 hover:underline">elige un archivo</span>
          </span>
        </span>
      </label>
      <p
        id={messageId}
        aria-live="polite"
        className={cn('flex items-start gap-1.5 text-xs', error ? 'text-destructive' : 'text-muted-foreground')}
      >
        {error && <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />}
        {error ?? hint}
      </p>
    </div>
  )
}

export { FileDropzone, type FileDropzoneProps }
