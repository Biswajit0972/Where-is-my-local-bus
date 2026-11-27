export default function StopTimeline({ stops }) {
  return (
    <ol className="relative">
      {stops.map((s, i) => {
        const last = i === stops.length - 1
        return (
          <li key={s.name} className="relative flex gap-3 pb-4 last:pb-0">
            {!last && <span className={`absolute left-[9px] top-5 h-full w-0.5 ${s.passed ? 'bg-brand-600' : 'bg-slate-200'}`} />}
            <span
              className={`relative z-10 mt-0.5 size-5 shrink-0 rounded-full border-[3px] ${
                s.next ? 'border-brand-600 bg-white ring-4 ring-brand-100' : s.passed ? 'border-brand-600 bg-brand-600' : 'border-slate-300 bg-white'
              }`}
            />
            <div className="flex flex-1 items-baseline justify-between gap-2">
              <span className={`text-sm ${s.next ? 'font-bold text-brand-800' : s.passed ? 'text-slate-500' : 'font-semibold text-ink'}`}>
                {s.name}
                {s.next && <span className="ml-1.5 text-xs font-semibold text-brand-600">· Next</span>}
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-500">{s.time}</span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
