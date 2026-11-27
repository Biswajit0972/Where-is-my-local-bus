const TONES = {
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  blue: 'bg-brand-50 text-brand-700 ring-brand-200',
  slate: 'bg-slate-100 text-slate-600 ring-slate-200',
}
const DOTS = {
  green: 'bg-emerald-500',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
  blue: 'bg-brand-500',
  slate: 'bg-slate-400',
}

export default function StatusPill({ tone = 'slate', icon: Icon, pulse = false, children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${TONES[tone]}`}>
      {Icon ? (
        <Icon className="size-3.5" strokeWidth={2.5} />
      ) : (
        <span className="relative flex size-2">
          {pulse && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${DOTS[tone]}`} />}
          <span className={`relative inline-flex size-2 rounded-full ${DOTS[tone]}`} />
        </span>
      )}
      {children}
    </span>
  )
}
