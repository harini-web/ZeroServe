// DonorDashboard.jsx
import { Link } from 'react-router-dom'
import { Box, PlusCircle, ShieldCheck, Truck } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import SectionHeader from '../../components/common/SectionHeader'
import StatCard from '../../components/common/StatCard'
import Button from '../../components/common/Button'

export default function DonorDashboard() {
  return (
    <DashboardLayout>
      <SectionHeader
        eyebrow="Donor Dashboard"
        title="Manage your food donations"
        description="Create listings, view delivery progress, and reduce food waste efficiently."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Active Listings" value="12" icon={Box} />
        <StatCard title="Completed Donations" value="38" icon={Truck} />
        <StatCard title="Reliability Score" value="95" icon={ShieldCheck} />
        <StatCard title="New Listing" value="Ready" icon={PlusCircle} />
      </div>

      <div className="mt-8 rounded-3xl bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-bold text-slate-900">Quick actions</h2>
        <div className="mt-4 flex gap-4">
          <Link to="/donor/create"><Button>Create food listing</Button></Link>
          <Link to="/profile"><Button variant="secondary">Update profile</Button></Link>
        </div>
      </div>
    </DashboardLayout>
  )
}
