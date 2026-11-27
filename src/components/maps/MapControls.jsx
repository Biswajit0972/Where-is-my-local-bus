import { LocateFixed, Minus, Plus } from 'lucide-react'

// Touch-sized floating controls. Handlers are wired to the map in Phase 3.
export default function MapControls({ onZoomIn, onZoomOut, onRecenter, className = '' }) {
  const btn = 'grid size-12 place-items-center bg-white text-slate-700 active:bg-slate-100'
  return (
    <div className={`absolute right-3 z-10 flex flex-col gap-3 ${className}`}>
      <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200">
        <button className={btn} onClick={onZoomIn} aria-label="Zoom in"><Plus className="size-5" /></button>
        <div className="h-px bg-slate-200" />
        <button className={btn} onClick={onZoomOut} aria-label="Zoom out"><Minus className="size-5" /></button>
      </div>
      <button className={`${btn} rounded-2xl text-brand-700 shadow-lg ring-1 ring-slate-200`} onClick={onRecenter} aria-label="Recenter">
        <LocateFixed className="size-5" />
      </button>
    </div>
  )
}
