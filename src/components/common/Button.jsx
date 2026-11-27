import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary: 'bg-brand-700 text-white shadow-lg shadow-brand-700/25 active:bg-brand-800',
  danger: 'bg-red-600 text-white shadow-lg shadow-red-600/25 active:bg-red-700',
  success: 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 active:bg-emerald-700',
  secondary: 'bg-white text-brand-800 ring-1 ring-slate-200 active:bg-slate-50',
  ghost: 'bg-transparent text-brand-700 active:bg-brand-50',
}

const SIZES = {
  md: 'h-12 px-5 text-[15px] rounded-xl',
  lg: 'h-14 px-6 text-base rounded-2xl',
  xl: 'h-16 px-6 text-lg rounded-2xl', // driver Start/End Trip
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon: Icon,
  className = '',
  children,
  disabled,
  ...props
}) {
  return (
    <button
      className={`inline-flex w-full select-none items-center justify-center gap-2 font-bold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="size-5 animate-spin" /> : Icon && <Icon className="size-5" strokeWidth={2.5} />}
      {children}
    </button>
  )
}
