'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CircleUserRound, LogOut, UserRound } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@mitay/ui/organisms/dropdown-menu'
import { adminAccountFixture } from '@/modules/identity/presentation/shared/fixtures/adminAccountFixture'
import { ADMIN_LOGIN_PATH } from '@/modules/identity/presentation/shared/loginPath'
import { SignOutConfirmDialog } from '@/modules/identity/presentation/user-menu/components/SignOutConfirmDialog'

export function UserMenu() {
  const router = useRouter()
  const account = adminAccountFixture
  const [isConfirmingSignOut, setIsConfirmingSignOut] = useState(false)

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
        onConfirm={() => router.replace(ADMIN_LOGIN_PATH)}
      />
    </>
  )
}
