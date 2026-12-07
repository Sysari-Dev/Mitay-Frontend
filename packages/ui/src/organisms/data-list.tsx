import type { ComponentProps, ReactNode } from 'react'
import { Slot } from 'radix-ui'

import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { cn } from '@mitay/ui/lib/utils'

type DataListProps = {
  label: string
  columns: string[]
  gridClassName: string
  children: ReactNode
  className?: string
}

const dataListFrameClassName = 'border-border bg-card overflow-hidden rounded-xl border'

function DataListHeader({ columns, gridClassName }: Pick<DataListProps, 'columns' | 'gridClassName'>) {
  return (
    <div
      aria-hidden
      className={cn(
        'border-border bg-muted/50 text-muted-foreground hidden border-b px-4 py-2.5 text-xs font-medium tracking-wide uppercase md:grid md:items-center md:gap-4',
        gridClassName,
      )}
    >
      {columns.map((column, index) => (
        <span key={`${column}-${index}`}>{column}</span>
      ))}
    </div>
  )
}

function DataList({ label, columns, gridClassName, children, className }: DataListProps) {
  return (
    <div data-slot="data-list" className={cn(dataListFrameClassName, className)}>
      <DataListHeader columns={columns} gridClassName={gridClassName} />
      <ul aria-label={label} className="divide-border divide-y">
        {children}
      </ul>
    </div>
  )
}

type DataListRowProps = ComponentProps<'div'> & {
  gridClassName: string
  asChild?: boolean
}

function DataListRow({ gridClassName, asChild = false, className, ...props }: DataListRowProps) {
  const Comp = asChild ? Slot.Root : 'div'
  return (
    <li>
      <Comp
        data-slot="data-list-row"
        className={cn(
          'flex items-start gap-3 px-4 py-4 md:grid md:items-center md:gap-4',
          asChild && 'hover:bg-muted focus-visible:ring-ring outline-none focus-visible:ring-2 focus-visible:ring-inset',
          gridClassName,
          className,
        )}
        {...props}
      />
    </li>
  )
}

type DataListSkeletonProps = {
  columns: string[]
  gridClassName: string
  rows?: number
  className?: string
}

const skeletonWidths = ['w-48', 'w-40', 'w-24', 'w-20']

function DataListSkeleton({ columns, gridClassName, rows = 5, className }: DataListSkeletonProps) {
  return (
    <div aria-hidden data-slot="data-list" className={cn(dataListFrameClassName, className)}>
      <DataListHeader columns={columns} gridClassName={gridClassName} />
      <ul className="divide-border divide-y">
        {Array.from({ length: rows }, (_, rowIndex) => (
          <li key={rowIndex} className={cn('flex flex-col gap-2 px-4 py-4 md:grid md:items-center md:gap-4', gridClassName)}>
            {columns.map((column, columnIndex) =>
              column ? (
                <Skeleton
                  key={columnIndex}
                  className={cn('h-5 max-w-full', skeletonWidths[columnIndex % skeletonWidths.length])}
                />
              ) : (
                <span key={columnIndex} />
              ),
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export { DataList, DataListRow, DataListSkeleton, type DataListProps, type DataListRowProps, type DataListSkeletonProps }
