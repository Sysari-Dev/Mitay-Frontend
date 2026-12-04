import { AdminLayout } from '@/shared/components/AdminLayout'

export default function DashboardLayout({ children }: LayoutProps<'/'>) {
  return <AdminLayout>{children}</AdminLayout>
}
