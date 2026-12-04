import type { ReactNode } from 'react'
import { BookOpen, CircleUserRound, House, Megaphone, Store } from 'lucide-react'
import { ThemeToggle } from '@mitay/ui/molecules/theme-toggle'
import { type SidebarNavGroup } from '@mitay/ui/organisms/sidebar'
import { DashboardTemplate } from '@mitay/ui/templates/dashboard-template'
import { UserMenu } from '@/modules/identity/presentation/user-menu/UserMenu'
import { NoticesMenu } from '@/modules/notifications/presentation/notices-menu/NoticesMenu'
import { RestaurantStatusCard } from '@/modules/restaurant/presentation/restaurant-status-card/RestaurantStatusCard'

const erpNavigation: SidebarNavGroup[] = [
  {
    items: [{ href: '/', label: 'Inicio', icon: <House /> }],
  },
  {
    label: 'Mi negocio',
    items: [
      { href: '/restaurant', label: 'Mi restaurante', icon: <Store /> },
      { href: '/catalog', label: 'Mi carta', icon: <BookOpen /> },
      { href: '/campaigns', label: 'Campañas', icon: <Megaphone /> },
    ],
  },
  {
    label: 'Cuenta',
    items: [{ href: '/account', label: 'Mi cuenta', icon: <CircleUserRound /> }],
  },
]

function TopbarActions() {
  return (
    <>
      <NoticesMenu />
      <ThemeToggle />
      <UserMenu />
    </>
  )
}

export function ErpLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardTemplate
      brand={{ title: 'MITAY', subtitle: 'Restaurantes', href: '/' }}
      navigation={erpNavigation}
      sidebarFooter={<RestaurantStatusCard />}
      topbarActions={<TopbarActions />}
    >
      {children}
    </DashboardTemplate>
  )
}
