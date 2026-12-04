'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CircleUserRound, LogOut, Smartphone, Store, UserRound } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@mitay/ui/organisms/dropdown-menu'
import { SignOutConfirmDialog } from '@/modules/identity/presentation/shared/components/SignOutConfirmDialog'
import { accountFixture } from '@/modules/identity/presentation/shared/fixtures/accountFixture'
import { redirectToWeb } from '@/modules/identity/presentation/shared/redirectToWeb'
import { AppDownloadDialog } from '@/shared/components/AppDownloadDialog'

export function UserMenu() {
  const account = accountFixture
  const [isConfirmingSignOut, setIsConfirmingSignOut] = useState(false)
  const [isAppDownloadOpen, setIsAppDownloadOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" color="neutral" size="icon" className="rounded-full" aria-label="Menú de tu cuenta">
            <CircleUserRound className="size-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64">
          <div className="flex flex-col px-3 py-2">
            <span className="truncate text-sm font-semibold">{account.fullName}</span>
            <span className="text-muted-foreground truncate text-xs">{account.email}</span>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/account">
              <UserRound />
              Mi cuenta
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/restaurant">
              <Store />
              Mi restaurante
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setIsAppDownloadOpen(true)}>
            <Smartphone />
            Descargar la app MITAY
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem tone="destructive" onSelect={() => setIsConfirmingSignOut(true)}>
            <LogOut />
            Cerrar sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <SignOutConfirmDialog
        open={isConfirmingSignOut}
        onOpenChange={setIsConfirmingSignOut}
        onConfirm={redirectToWeb}
      />
      <AppDownloadDialog open={isAppDownloadOpen} onOpenChange={setIsAppDownloadOpen} />
    </>
  )
}
