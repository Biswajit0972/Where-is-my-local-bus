import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function PageHeader({ title, subtitle, back = false, right }) {
  const navigate = useNavigate()
  return (
    <header className="pt-safe sticky top-0 z-30 bg-brand-700 px-4 pb-4 text-white">
      <div className="flex min-h-11 items-center gap-2">
        {back && (
          <button
            onClick={() => navigate(-1)}
            className="-ml-2 grid size-11 place-items-center rounded-full active:bg-white/10"
            aria-label="Go back"
          >
            <ArrowLeft className="size-6" />
          </button>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-extrabold">{title}</h1>
          {subtitle && <p className="truncate text-sm text-brand-100">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  )
}
