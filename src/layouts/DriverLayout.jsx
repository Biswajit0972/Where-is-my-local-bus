import { Outlet } from 'react-router-dom'

// Driver screens are single-task and full height — no tab bar, so nothing
// competes with the Start/End Trip buttons.
export default function DriverLayout() {
  return (
    <div className="h-dvh-screen flex flex-col bg-slate-50">
      <Outlet />
    </div>
  )
}
