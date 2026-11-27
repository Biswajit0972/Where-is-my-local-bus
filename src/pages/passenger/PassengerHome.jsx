import { useState } from 'react'
import { ArrowUpDown, Bus, Circle, History, LocateFixed, MapPin, Search, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import { STORAGE_KEYS } from '../../utils/constants'
import { storage } from '../../utils/storage'
import { PREVIEW_POPULAR_ROUTES } from '../../utils/previewData'
import {getLocation, getLocationName} from "../../services/location.js";

const popularRoutes = import.meta.env.DEV ? PREVIEW_POPULAR_ROUTES : [] // Phase 7: from backend

export default function PassengerHome() {
  const navigate = useNavigate()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [recent, setRecent] = useState(() => storage.get(STORAGE_KEYS.RECENT_SEARCHES, []));
  const [autoLocation, setAutoLocation] = useState(false);

  const search = (f = from, t = to) => {
    if (!f.trim() || !t.trim()) return
    const next = [{ from: f.trim(), to: t.trim() }, ...recent.filter((r) => !(r.from === f && r.to === t))].slice(0, 5)
    storage.set(STORAGE_KEYS.RECENT_SEARCHES, next)
    setRecent(next)
    navigate(`/passenger/search?from=${encodeURIComponent(f.trim())}&to=${encodeURIComponent(t.trim())}`)
  }

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  //! handle user current location

    const handleAutoLocation = async () => {
      try {
          setAutoLocation(true)
          const {lat, lng} = await getLocation();
          const location = await getLocationName(lat,lng);
          setFrom(location);
          setAutoLocation(false)
      }catch (e) {
          console.error(e)
      }
    }

  return (
    <>
      <header className="pt-safe bg-brand-700 px-5 pb-24 text-white">
        <div className="flex h-12 items-center gap-2 font-extrabold"><Bus className="size-5" /> Where Is My Bus?</div>
        <h1 className="mt-2 text-2xl font-extrabold">Where are you going?</h1>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          search()
        }}
        className="mx-4 -mt-20 rounded-3xl bg-white p-4 shadow-xl shadow-slate-900/10 ring-1 ring-slate-200"
      >
        <div className="relative">
          <Field icon={Circle} iconClass="text-brand-600 fill-brand-600 size-3.5" label="From" value={from} onChange={setFrom} placeholder="Source stop" />
          <div className="ml-5.5 h-3 border-l-2 border-dotted border-slate-300" />
          <Field icon={MapPin} iconClass="text-red-500 size-4" label="To" value={to} onChange={setTo} placeholder="Destination stop" />
          <button
            type="button"
            onClick={swap}
            className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700 shadow ring-1 ring-slate-200"
            aria-label="Swap source and destination"
          >
            <ArrowUpDown className="size-5" />
          </button>
        </div>

        <button
          type="button"
          className="mt-3 flex h-11 items-center gap-2 rounded-xl px-2 text-sm font-bold text-brand-700 active:bg-brand-50"
          onClick={handleAutoLocation}
          disabled={autoLocation}
        >
          <LocateFixed className="size-4" /> Use my current location
        </button>

        <Button type="submit" size="lg" icon={Search} className="mt-2" disabled={!from.trim() || !to.trim()}>
          Search Buses
        </Button>
      </form>

      <Section icon={History} title="Recent searches">
        {recent.length === 0 ? (
          <p className="px-1 text-sm text-slate-500">Your recent searches will appear here.</p>
        ) : (
          recent.map((r) => <RouteRow key={`${r.from}-${r.to}`} {...r} onClick={() => search(r.from, r.to)} />)
        )}
      </Section>

      <Section icon={TrendingUp} title="Popular routes">
        {popularRoutes.map((r) => (
          <RouteRow key={`${r.from}-${r.to}`} {...r} onClick={() => search(r.from, r.to)} />
        ))}
      </Section>
    </>
  )
}

function Field({ icon: Icon, iconClass, label, value, onChange, placeholder }) {
  return (
    <label className="flex h-14 items-center gap-3 rounded-2xl pl-4 pr-14 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-400">
      <Icon className={iconClass} />
      <span className="sr-only">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:font-medium placeholder:text-slate-400"
      />
    </label>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="mt-6 px-4">
      <h2 className="mb-2 flex items-center gap-2 px-1 text-sm font-extrabold text-slate-700">
        <Icon className="size-4 text-slate-400" /> {title}
      </h2>
      <div className="space-y-2">{children}</div>
    </section>
  )
}

function RouteRow({ from, to, onClick }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 rounded-2xl p-3.5 text-left ring-1 ring-slate-200 active:bg-slate-50">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Bus className="size-5" /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">{from}</span>
        <span className="block truncate text-sm text-slate-500">to {to}</span>
      </span>
    </button>
  )
}
