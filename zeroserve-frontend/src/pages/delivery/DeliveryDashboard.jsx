// DeliveryDashboard.jsx
import { useQuery } from '@tanstack/react-query'
import { Clock3, MapPinned, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../layouts/DashboardLayout'
import SectionHeader from '../../components/common/SectionHeader'
import StatCard from '../../components/common/StatCard'
import { deliveryApi } from '../../api/deliveryApi'

export default function DeliveryDashboard() {
  const { data } = useQuery({
    queryKey: ['delivery-suggestions'],
    queryFn: () => deliveryApi.suggestions({}),
  })

  const tasks = data?.data || data || []

  return (
    <DashboardLayout>
      <SectionHeader
        eyebrow="Delivery Partner Dashboard"
        title="Accept and complete food rescue tasks"
        description="View smart-assigned tasks, update statuses, and maintain your reliability score."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Assigned Tasks" value={tasks.length} icon={Truck} />
        <StatCard title="Avg ETA" value="24 min" icon={Clock3} />
        <StatCard title="Coverage Area" value="12 km" icon={MapPinned} />
        <StatCard title="Reliability" value="96" icon={ShieldCheck} />
      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">
        {tasks.length ? tasks.map((task) => (
          <div key={task.id} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Task #{task.id}</h3>
                <p className="mt-2 text-sm text-slate-600">Pickup: {task.pickup_address}</p>
                <p className="text-sm text-slate-600">Drop: {task.drop_address}</p>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                ETA {task.estimated_eta_minutes || 20}m
              </span>
            </div>

            <div className="mt-5 flex gap-3">
              <Link to={`/delivery/task/${task.id}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
                Open Task
              </Link>
            </div>
          </div>
        )) : (
          <div className="rounded-3xl bg-white p-6 shadow-soft">No tasks available right now.</div>
        )}
      </div>
    </DashboardLayout>
  )
}
