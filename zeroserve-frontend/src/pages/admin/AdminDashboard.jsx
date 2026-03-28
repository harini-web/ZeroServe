// AdminDashboard.jsx
import DashboardLayout from '../../layouts/DashboardLayout'
import SectionHeader from '../../components/common/SectionHeader'
import StatCard from '../../components/common/StatCard'
import { ShieldAlert, Users, PackageSearch, Activity } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <SectionHeader eyebrow="Admin Dashboard" title="Monitor platform activity" description="Review flagged users, inspect suspicious listings, and keep the platform reliable." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Users" value="154" icon={Users} />
        <StatCard title="Flagged Users" value="8" icon={ShieldAlert} />
        <StatCard title="Flagged Listings" value="5" icon={PackageSearch} />
        <StatCard title="Active Sessions" value="72" icon={Activity} />
      </div>
    </DashboardLayout>
  )
}
