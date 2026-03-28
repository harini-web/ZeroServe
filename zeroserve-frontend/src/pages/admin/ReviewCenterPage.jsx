import DashboardLayout from '../../layouts/DashboardLayout'
import SectionHeader from '../../components/common/SectionHeader'

export default function ReviewCenterPage() {
  return (
    <DashboardLayout>
      <SectionHeader eyebrow="Admin" title="Review center" description="Moderation page placeholder for flagged users and listings." />
      <div className="rounded-3xl bg-white p-6 shadow-soft">Flag review tables will come here.</div>
    </DashboardLayout>
  )
}
