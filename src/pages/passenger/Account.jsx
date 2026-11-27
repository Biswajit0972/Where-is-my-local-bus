import { ChevronRight, LogIn, SteeringWheel } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/common/PageHeader'

export default function Account() {
  return (
    <>
      <PageHeader title="Account" />
      <div className="space-y-2 p-4">
        <Row to="/login?role=passenger" icon={LogIn} label="Sign in" />
        <Row to="/login?role=driver" icon={SteeringWheel} label="Driver sign in" />
      </div>
    </>
  )
}

function Row({ to, icon: Icon, label }) {
  return (
    <Link to={to} className="flex h-14 items-center gap-3 rounded-2xl bg-white px-4 font-bold ring-1 ring-slate-200 active:bg-slate-50">
      <Icon className="size-5 text-brand-700" />
      <span className="flex-1">{label}</span>
      <ChevronRight className="size-5 text-slate-400" />
    </Link>
  )
}
