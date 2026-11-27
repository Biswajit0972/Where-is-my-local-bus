import { Bus, ChevronRight, SteeringWheel, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="h-dvh-screen pt-safe pb-safe flex flex-col bg-brand-700 px-5 text-white">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mb-6 grid size-16 place-items-center rounded-2xl bg-white text-brand-700 shadow-xl">
          <Bus className="size-9" strokeWidth={2.25} />
        </div>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
          Where Is
          <br />
          My Bus?
        </h1>
        <p className="mt-3 max-w-xs text-brand-100">See your bus move live on the map, straight from the driver’s phone.</p>
      </div>

      <div className="space-y-3 pb-2">
        <RoleLink to="/passenger" icon={Users} title="I’m a passenger" subtitle="Find and track buses" primary />
        <RoleLink to="/login?role=driver" icon={SteeringWheel} title="I’m a driver" subtitle="Sign in to start a trip" />
      </div>
    </div>
  )
}

function RoleLink({ to, icon: Icon, title, subtitle, primary }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-4 rounded-2xl p-4 transition active:scale-[0.98] ${
        primary ? 'bg-white text-ink shadow-xl' : 'bg-white/10 text-white ring-1 ring-white/20'
      }`}
    >
      <span className={`grid size-12 place-items-center rounded-xl ${primary ? 'bg-brand-50 text-brand-700' : 'bg-white/15'}`}>
        <Icon className="size-6" />
      </span>
      <span className="flex-1">
        <span className="block font-bold">{title}</span>
        <span className={`block text-sm ${primary ? 'text-slate-500' : 'text-brand-100'}`}>{subtitle}</span>
      </span>
      <ChevronRight className="size-5 opacity-60" />
    </Link>
  )
}
