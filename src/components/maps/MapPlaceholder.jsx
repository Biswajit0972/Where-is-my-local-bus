import { MapPinned } from 'lucide-react'
import { hasMapsKey } from '../../config/maps'

// Stand-in for the Google Map until Phase 3. Fills its parent.
export default function MapPlaceholder({ label = 'Live map' }) {
  return (
    <div className="map-grid relative flex size-full items-center justify-center">
      <div className="rounded-2xl bg-white/90 px-4 py-3 text-center shadow-sm ring-1 ring-slate-200 backdrop-blur">
        <MapPinned className="mx-auto size-6 text-brand-600" />
        <p className="mt-1 text-sm font-bold text-ink">{label}</p>
        <p className="text-xs text-slate-500">
          {hasMapsKey() ? 'Google Maps connects in Phase 3' : 'Add VITE_GOOGLE_MAPS_API_KEY · Phase 3'}
        </p>
      </div>
    </div>
  )
}
