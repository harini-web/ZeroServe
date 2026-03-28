// NgoDashboard.jsx
import DashboardLayout from '../../layouts/DashboardLayout'
import SectionHeader from '../../components/common/SectionHeader'
import StatCard from '../../components/common/StatCard'
import { HeartHandshake, MapPinned, PackageCheck, Timer } from 'lucide-react'

export default function NgoDashboard() {
  return (
    <DashboardLayout>
      <SectionHeader eyebrow="NGO Dashboard" title="Find food listings near you" description="Browse urgent and nearby donations, claim them, and coordinate rescue." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Nearby Listings" value="18" icon={MapPinned} />
        <StatCard title="Urgent Food" value="6" icon={Timer} />
        <StatCard title="Claimed Today" value="4" icon={PackageCheck} />
        <StatCard title="Communities Served" value="9" icon={HeartHandshake} />
      </div>
    </DashboardLayout>
  )
}
