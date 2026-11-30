import type { ComponentProps } from 'react'

import { cn } from '@mitay/ui/lib/utils'

type LogoVariant = 'sm' | 'md' | 'xl'

type LogoProps = Omit<ComponentProps<'svg'>, 'children' | 'viewBox'> & {
  variant?: LogoVariant
  title?: string
}

const brandColors = {
  background: '#E84E34',
  white: '#FFFFFF',
  body: '#EBEBEB',
  shade: '#C8C6C7',
  ring: '#D13601',
  smile: '#FFA90A',
}

const letterPath =
  'M690 905L760 455C775 360 870 360 893 455L960 730C990 861 1058 861 1088 730L1155 455C1178 360 1273 360 1288 455L1358 905'
const smilePath = 'M823 963Q1024 1160 1225 963'
const bowlCutPath = 'M590 780H1458L1470 930H578Z'
const bowlBodyPath = 'M311 1023A713 669 0 0 0 1737 1023Z'

const strokeWidths: Record<LogoVariant, { letter: number; smile: number }> = {
  sm: { letter: 124, smile: 100 },
  md: { letter: 92, smile: 70 },
  xl: { letter: 92, smile: 70 },
}

function Bowl({ variant }: { variant: LogoVariant }) {
  if (variant === 'xl') {
    return (
      <>
        <path d={bowlBodyPath} fill={brandColors.shade} />
        <path d="M330 1023A652 640 0 0 0 1634 1023Z" fill={brandColors.body} />
        <ellipse cx="1024" cy="1023" rx="713" ry="228" fill={brandColors.white} />
        <ellipse cx="1024" cy="1028" rx="616" ry="164" fill={brandColors.ring} />
        <ellipse cx="1024" cy="1050" rx="575" ry="142" fill={brandColors.background} />
      </>
    )
  }
  return (
    <>
      <path d={bowlBodyPath} fill={variant === 'sm' ? brandColors.white : brandColors.body} />
      <ellipse cx="1024" cy="1023" rx="713" ry="228" fill={brandColors.white} />
      {variant === 'sm' ? (
        <ellipse cx="1024" cy="1040" rx="590" ry="150" fill={brandColors.background} />
      ) : (
        <ellipse cx="1024" cy="1028" rx="616" ry="164" fill={brandColors.background} />
      )}
    </>
  )
}

function Logo({ variant = 'md', title, className, ...props }: LogoProps) {
  const widths = strokeWidths[variant]
  return (
    <svg
      data-slot="logo"
      viewBox="0 0 2048 2048"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={cn('block', className)}
      {...props}
    >
      {title && <title>{title}</title>}
      <rect width="2048" height="2048" fill={brandColors.background} />
      <Bowl variant={variant} />
      <path d={bowlCutPath} fill={brandColors.background} />
      <path
        d={letterPath}
        fill="none"
        stroke={brandColors.white}
        strokeWidth={widths.letter}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={smilePath} fill="none" stroke={brandColors.smile} strokeWidth={widths.smile} strokeLinecap="round" />
    </svg>
  )
}

export { Logo, type LogoProps, type LogoVariant }
