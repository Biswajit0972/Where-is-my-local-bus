import { TriangleAlert } from 'lucide-react'

// Honest disclosure of the web-platform limitation (spec §9).
export default function BackgroundLimitNotice() {
  return (
    <div className="flex gap-3 rounded-2xl bg-amber-50 p-3.5 ring-1 ring-amber-200">
      <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-600" />
      <p className="text-[13px] leading-snug text-amber-900">
        <span className="font-bold">Keep this screen open while driving.</span> Android may pause browser GPS when the
        screen locks or you switch apps, and passengers will stop seeing updates.
      </p>
    </div>
  )
}
