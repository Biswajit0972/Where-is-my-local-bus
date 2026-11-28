import './Loading.css'

function FlyingBus() {
  return (
    <svg
      aria-hidden="true"
      className="loading-bus h-14 w-24 drop-shadow-lg"
      viewBox="0 0 120 72"
      fill="none"
    >
      <path d="M16 48h-9M21 56h-14M25 64h-10" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 17a5 5 0 0 1 5-5h49c8 0 14 6 14 14v23H25V17Z" fill="#2563eb" />
      <path d="M31 18h45a9 9 0 0 1 9 9v9H31V18Z" fill="#dbeafe" />
      <path d="M33 21h16v12H33zM53 21h16v12H53zM73 21h8v12h-8z" fill="#60a5fa" />
      <path d="M25 40h68v8H25z" fill="#1e40af" />
      <path d="M34 43h7M48 43h7M62 43h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M91 34h5a7 7 0 0 1 7 7v3h-10v-10Z" fill="#fbbf24" />
      <circle cx="41" cy="51" r="6" fill="#0f172a" />
      <circle cx="41" cy="51" r="2.5" fill="#bfdbfe" />
      <circle cx="82" cy="51" r="6" fill="#0f172a" />
      <circle cx="82" cy="51" r="2.5" fill="#bfdbfe" />
      <path d="M56 12V7M52 9h8" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Loading({
  message = 'Finding your bus',
  detail = 'Just a moment while we get things moving.',
  fullScreen = false,
  className = '',
}) {
  return (
    <div
      className={`loading-scene flex flex-col items-center justify-center text-center ${fullScreen ? 'min-h-dvh' : 'min-h-64'} ${className}`}
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div className="relative mb-6 grid size-36 place-items-center rounded-full bg-brand-50 ring-1 ring-brand-100">
        <span className="loading-orbit absolute inset-2 rounded-full border border-dashed border-brand-200" />
        <span className="absolute right-7 top-7 size-2 rounded-full bg-amber-400" />
        <FlyingBus />
      </div>
      <p className="text-base font-extrabold tracking-tight text-ink">{message}</p>
      {detail && <p className="mt-1.5 max-w-xs px-4 text-sm text-slate-500">{detail}</p>}
      <div className="mt-5 flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((dot) => <span key={dot} className="loading-dot size-1.5 rounded-full bg-brand-500" style={{ animationDelay: `${dot * 160}ms` }} />)}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  )
}
