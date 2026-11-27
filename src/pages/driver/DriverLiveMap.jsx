import { ArrowLeft, Crosshair, Gauge, Timer } from 'lucide-react'
import { Link } from 'react-router-dom'
import BottomSheet from '../../components/common/BottomSheet'
import MapControls from '../../components/maps/MapControls'
import MapPlaceholder from '../../components/maps/MapPlaceholder'
import InfoTile from '../../components/tracking/InfoTile'
import { GpsPill, LivePill, NetworkPill } from '../../components/tracking/StatusBar'
import { useDriverGPS } from '../../hooks/useDriverGPS'
import { useOnlineStatus } from '../../hooks/useOnlineStatus'
import { CONNECTION_STATUS } from '../../utils/constants'
import { formatAccuracy, formatCoord, formatDuration } from '../../utils/format'

export default function DriverLiveMap() {
  const online = useOnlineStatus()
  const gps = useDriverGPS()
  const p = gps.position

  return (
    <div className="relative flex-1">
      <div className="absolute inset-0">
        <MapPlaceholder label="Driver live map" />
      </div>

      <div className="pt-safe absolute inset-x-0 top-0 z-10 flex items-center gap-2 px-3">
        <Link to="/driver" className="grid size-12 place-items-center rounded-2xl bg-white shadow-lg ring-1 ring-slate-200" aria-label="Back">
          <ArrowLeft className="size-5" />
        </Link>
        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white/95 p-1.5 shadow-lg ring-1 ring-slate-200">
          <GpsPill status={gps.status} />
          <NetworkPill online={online} />
          <LivePill status={CONNECTION_STATUS.DISCONNECTED} />
        </div>
      </div>

      <MapControls className="bottom-[290px]" />

      <BottomSheet>
        <div className="grid grid-cols-2 gap-2.5">
          <InfoTile icon={Crosshair} label="Latitude" value={formatCoord(p?.lat)} mono />
          <InfoTile icon={Crosshair} label="Longitude" value={formatCoord(p?.lng)} mono />
          <InfoTile icon={Gauge} label="Accuracy" value={formatAccuracy(p?.accuracy)} mono />
          <InfoTile icon={Timer} label="Trip time" value={formatDuration(0)} mono />
        </div>
        <p className="py-4 text-center text-sm text-slate-500">Start a trip from the dashboard to begin sharing location.</p>
      </BottomSheet>
    </div>
  )
}
