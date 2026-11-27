import { useState } from 'react'
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '../../components/common/Button'
import PageHeader from '../../components/common/PageHeader'

// Phase 1: form UI and client-side validation only.
// Phase 2 calls authService.login and stores the JWT via AuthContext.
export default function Login() {
  const [params] = useSearchParams()
  const role = params.get('role') === 'driver' ? 'driver' : 'passenger'
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.identifier.trim() || !form.password) {
      setError('Enter your email/username and password.')
      return
    }
    setError('Sign-in connects to the server in Phase 2.')
  }

  return (
    <div className="h-dvh-screen flex flex-col bg-white">
      <PageHeader back title={role === 'driver' ? 'Driver sign in' : 'Passenger sign in'} subtitle="Where Is My Bus?" />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col px-5 pt-6" noValidate>
        <label className="text-sm font-bold text-slate-700" htmlFor="identifier">Email or username</label>
        <div className="relative mt-1.5">
          <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
          <input
            id="identifier"
            autoComplete="username"
            inputMode="email"
            autoCapitalize="none"
            value={form.identifier}
            onChange={update('identifier')}
            className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 font-medium outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
            placeholder="driver@transit.com"
          />
        </div>

        <label className="mt-5 text-sm font-bold text-slate-700" htmlFor="password">Password</label>
        <div className="relative mt-1.5">
          <Lock className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={form.password}
            onChange={update('password')}
            className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-14 font-medium outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-slate-500 active:bg-slate-100"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </div>

        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}

        <div className="mt-auto space-y-3 pb-safe pt-6">
          <Button type="submit" size="lg" icon={LogIn}>Sign in</Button>
          {role === 'driver' && (
            <Link to="/driver" className="block py-2 text-center text-sm font-semibold text-brand-700">
              Preview driver dashboard (dev only)
            </Link>
          )}
        </div>
      </form>
    </div>
  )
}
