import { ArrowLeft, Clock, Flag, MapPin } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import BottomSheet from '../../components/common/BottomSheet'
import StatusPill from '../../components/common/StatusPill'
import StopTimeline from '../../components/bus/StopTimeline'
import MapControls from '../../components/maps/MapControls'
import MapPlaceholder from '../../components/maps/MapPlaceholder'
import { LivePill } from '../../components/tracking/StatusBar'
import { useBusTracking } from '../../hooks/useBusTracking'
import { formatTime } from '../../utils/format'
import { PREVIEW_BUSES, PREVIEW_STOPS } from '../../utils/previewData'

export default function LiveTracking() {
  const { busId } = useParams()
  const navigate = useNavigate()
  const tracking = useBusTracking(busId)
  const bus = import.meta.env.DEV ? PREVIEW_BUSES.find((b) => String(b.id) === busId) : null
  const stops = import.meta.env.DEV ? PREVIEW_STOPS : []

  return (
    <div className="h-dvh-screen relative overflow-hidden">
      <div className="absolute inset-0">
        <MapPlaceholder label="Live bus location" />
      </div>

      <div className="pt-safe absolute inset-x-0 top-0 z-10 flex items-center gap-2 px-3">
        <button onClick={() => navigate(-1)} className="grid size-12 place-items-center rounded-2xl bg-white shadow-lg ring-1 ring-slate-200" aria-label="Back">
          <ArrowLeft className="size-5" />
        </button>
        <div className="flex flex-1 items-center justify-between rounded-2xl bg-white/95 px-3 py-2 shadow-lg ring-1 ring-slate-200">
          <span className="font-extrabold">Bus {bus?.number ?? busId}</span>
          <LivePill status={tracking.connection} />
        </div>
      </div>

      <MapControls className="bottom-[46%]" />

      <BottomSheet className="max-h-[44%] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold">{bus?.name ?? 'Bus'}</p>
            <p className="flex items-center gap-1 truncate text-sm text-slate-500">
              <Flag className="size-3.5 shrink-0" /> To {bus?.to ?? '—'}
            </p>
          </div>
          {tracking.isStale && <StatusPill tone="amber">Stale</StatusPill>}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-brand-50 p-3">
            <p className="flex items-center gap-1 text-[11px] font-bold uppercase text-brand-700"><Clock className="size-3.5" />Last updated</p>
            <p className="mt-0.5 font-mono font-bold tabular-nums">{formatTime(tracking.lastUpdated)}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="flex items-center gap-1 text-[11px] font-bold uppercase text-slate-500"><MapPin className="size-3.5" />Next stop</p>
            <p className="mt-0.5 truncate font-bold">{stops.find((s) => s.next)?.name ?? '—'}</p>
          </div>
        </div>

        <h3 className="mb-3 mt-5 text-sm font-extrabold text-slate-700">Stops</h3>
        <div className="pb-4">
          <StopTimeline stops={stops} />
        </div>
      </BottomSheet>
    </div>
  )
}
