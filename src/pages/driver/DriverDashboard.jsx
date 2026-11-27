import { useState } from 'react'
import { Bus, CircleStop, Clock, Hash, LogOut, Map, Play, Route, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import StatusPill from '../../components/common/StatusPill'
import { GpsPill, LivePill, NetworkPill } from '../../components/tracking/StatusBar'
import BackgroundLimitNotice from '../../components/tracking/BackgroundLimitNotice'
import { useDriverGPS } from '../../hooks/useDriverGPS'
import { useOnlineStatus } from '../../hooks/useOnlineStatus'
import { CONNECTION_STATUS, TRIP_STATUS } from '../../utils/constants'
import { formatTime } from '../../utils/format'
import { PREVIEW_DRIVER } from '../../utils/previewData'

const TRIP_VIEW = {
  [TRIP_STATUS.IDLE]: ['slate', 'Not started'],
  [TRIP_STATUS.STARTING]: ['blue', 'Starting…'],
  [TRIP_STATUS.ACTIVE]: ['green', 'On trip'],
  [TRIP_STATUS.ENDING]: ['amber', 'Ending…'],
  [TRIP_STATUS.COMPLETED]: ['blue', 'Completed'],
}

export default function DriverDashboard() {
  const online = useOnlineStatus()
  const gps = useDriverGPS()
  // Phase 1: local UI state only so both button states can be previewed.
  // Phase 4–6 replace this with the real start/end workflow.
  const [trip, setTrip] = useState(TRIP_STATUS.IDLE)
  const driver = import.meta.env.DEV ? PREVIEW_DRIVER : null

  const [tripTone, tripLabel] = TRIP_VIEW[trip]
  const isActive = trip === TRIP_STATUS.ACTIVE

  return (
    <>
      <header className="pt-safe bg-brand-700 px-5 pb-16 text-white">
        <div className="flex h-12 items-center justify-between">
          <div className="flex items-center gap-2 font-extrabold"><Bus className="size-5" /> Where Is My Bus?</div>
          <Link to="/" className="grid size-11 place-items-center rounded-full active:bg-white/10" aria-label="Sign out">
            <LogOut className="size-5" />
          </Link>
        </div>
        <p className="mt-3 text-sm text-brand-100">Welcome back</p>
        <h1 className="text-2xl font-extrabold">{driver?.name ?? 'Driver'}</h1>
      </header>

      <main className="-mt-12 flex-1 space-y-4 overflow-y-auto px-4 pb-4">
        {/* Assigned bus card */}
        <section className="rounded-3xl bg-white p-4 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Assigned bus</span>
            <StatusPill tone={tripTone} pulse={isActive}>{tripLabel}</StatusPill>
          </div>
          <div className="mt-3 flex items-center gap-4">
            <div className="grid size-16 place-items-center rounded-2xl bg-brand-700 text-2xl font-extrabold text-white">
              {driver?.bus.number ?? '—'}
            </div>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-mono text-sm font-bold text-ink">
                <Hash className="size-4 text-slate-400" />{driver?.bus.registration ?? 'No bus assigned'}
              </p>
              <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
                <Route className="mt-0.5 size-4 shrink-0 text-slate-400" />
                <span>{driver?.route.name ?? '—'}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Live status */}
        <section className="rounded-3xl bg-white p-4 ring-1 ring-slate-200">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Status</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <GpsPill status={gps.status} />
            <NetworkPill online={online} />
            <LivePill status={CONNECTION_STATUS.DISCONNECTED} />
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
            <Clock className="size-4 text-slate-400" />
            Last location sent: <span className="font-mono font-semibold text-ink">{formatTime(gps.lastSentAt)}</span>
          </div>
        </section>

        <Link
          to="/driver/map"
          className="flex items-center gap-3 rounded-3xl bg-white p-4 ring-1 ring-slate-200 active:bg-slate-50"
        >
          <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><Map className="size-5" /></span>
          <span className="flex-1">
            <span className="block font-bold">Open live map</span>
            <span className="block text-sm text-slate-500">Your position, route and accuracy</span>
          </span>
        </Link>

        <BackgroundLimitNotice />
      </main>

      {/* Primary actions — big targets, always in thumb reach */}
      <footer className="pb-safe space-y-2 border-t border-slate-200 bg-white px-4 pt-3">
        {!isActive ? (
          <Button size="xl" variant="success" icon={Play} onClick={() => setTrip(TRIP_STATUS.ACTIVE)} disabled={!driver}>
            Start Trip
          </Button>
        ) : (
          <Button size="xl" variant="danger" icon={CircleStop} onClick={() => setTrip(TRIP_STATUS.COMPLETED)}>
            End Trip
          </Button>
        )}
        <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="size-3.5" /> Location is shared only during an active trip
        </p>
      </footer>
    </>
  )
}
