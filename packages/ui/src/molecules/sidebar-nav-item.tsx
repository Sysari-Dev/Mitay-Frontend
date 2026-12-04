import type { ReactNode } from 'react'
import Link from 'next/link'

import { cn } from '@mitay/ui/lib/utils'

type SidebarNavItemProps = {
  href: string
  label: string
  icon?: ReactNode
  isActive?: boolean
}

function SidebarNavItem({ href, label, icon, isActive = false }: SidebarNavItemProps) {
  return (
    <Link
      href={href}
      title={label}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'group/item focus-visible:ring-sidebar-ring flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors outline-none focus-visible:ring-2 group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0',
        isActive
          ? 'bg-sidebar-primary text-sidebar-primary-foreground focus-visible:ring-offset-sidebar font-semibold focus-visible:ring-offset-2'
          : 'text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground font-medium',
      )}
    >
      <span
        aria-hidden
        className={cn('flex size-5 shrink-0 items-center justify-center [&_svg]:size-5', !isActive && 'opacity-70 group-hover/item:opacity-100')}
      >
        {icon}
      </span>
      <span className="truncate group-data-[state=collapsed]/sidebar:sr-only">{label}</span>
    </Link>
  )
}

export { SidebarNavItem, type SidebarNavItemProps }
