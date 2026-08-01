import type { Metadata } from 'next'
import AdminDashboardClient from '@/components/admin/AdminDashboardClient'

export const metadata: Metadata = { title: 'Admin Dashboard — Stickit' }

export default function AdminPage() {
  return (
    <div>
      <h1 className="heading-md text-white mb-8">Dashboard</h1>
      <AdminDashboardClient />
    </div>
  )
}
