import { Home, Search, Navigation, User } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const TABS = [
  { to: '/passenger', label: 'Home', icon: Home, end: true },
  { to: '/passenger/search', label: 'Buses', icon: Search },
  { to: '/passenger/tracking', label: 'Tracking', icon: Navigation },
  { to: '/passenger/account', label: 'Account', icon: User },
]

export default function PassengerLayout() {
  return (
    <div className="h-dvh-screen flex flex-col bg-slate-50">
      <main className="min-h-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <nav className="pb-safe border-t border-slate-200 bg-white">
        <ul className="mx-auto flex max-w-md">
          {TABS.map(({ to, label, icon: Icon, end }) => (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-bold ${isActive ? 'text-brand-700' : 'text-slate-400'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`grid h-7 w-14 place-items-center rounded-full transition ${isActive ? 'bg-brand-100' : ''}`}>
                      <Icon className="size-5" strokeWidth={isActive ? 2.5 : 2} />
                    </span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
