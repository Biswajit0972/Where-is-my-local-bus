export default function InfoTile({ icon: Icon, label, value, mono = false }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        {Icon && <Icon className="size-3.5" />}
        {label}
      </div>
      <div className={`mt-1 truncate text-[15px] font-bold text-ink ${mono ? 'font-mono tabular-nums' : ''}`}>{value}</div>
    </div>
  )
}
