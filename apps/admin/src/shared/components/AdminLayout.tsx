import type { ReactNode } from 'react'
import { ChartNoAxesCombined, CircleUserRound, House, MapPinned, Send, Store, UsersRound } from 'lucide-react'
import { ThemeToggle } from '@mitay/ui/molecules/theme-toggle'
import { type SidebarNavGroup } from '@mitay/ui/organisms/sidebar'
import { DashboardTemplate } from '@mitay/ui/templates/dashboard-template'
import { UserMenu } from '@/modules/identity/presentation/user-menu/UserMenu'

const adminNavigation: SidebarNavGroup[] = [
  {
    items: [{ href: '/', label: 'Inicio', icon: <House /> }],
  },
  {
    label: 'Operación',
    items: [
      { href: '/restaurants', label: 'Restaurantes', icon: <Store /> },
      { href: '/customers', label: 'Clientes', icon: <UsersRound /> },
      { href: '/zones', label: 'Zonas', icon: <MapPinned /> },
    ],
  },
  {
    label: 'Comunicación',
    items: [{ href: '/announcements', label: 'Avisos', icon: <Send /> }],
  },
  {
    label: 'Seguimiento',
    items: [{ href: '/metrics', label: 'Métricas', icon: <ChartNoAxesCombined /> }],
  },
  {
    label: 'Cuenta',
    items: [{ href: '/account', label: 'Mi cuenta', icon: <CircleUserRound /> }],
  },
]

function TopbarActions() {
  return (
    <>
      <ThemeToggle />
      <UserMenu />
    </>
  )
}

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardTemplate
      brand={{ title: 'MITAY', subtitle: 'Admin · Sysari', href: '/' }}
      navigation={adminNavigation}
      topbarActions={<TopbarActions />}
    >
      {children}
    </DashboardTemplate>
  )
}
