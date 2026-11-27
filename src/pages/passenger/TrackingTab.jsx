import { Navigation } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/common/PageHeader'

export default function TrackingTab() {
  return (
    <>
      <PageHeader title="Tracking" subtitle="Buses you’re following" />
      <EmptyState
        icon={Navigation}
        title="You’re not tracking a bus"
        message="Search for a route and tap Track Bus to follow it live."
        action={
          <Link to="/passenger" className="flex h-12 items-center justify-center rounded-xl bg-brand-700 font-bold text-white">
            Find a bus
          </Link>
        }
      />
    </>
  )
}
