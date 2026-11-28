import {ArrowRight, Clock, MapPin, Navigation} from 'lucide-react'
import {Link} from 'react-router-dom'
import StatusPill from '../common/StatusPill'

export default function BusCard({bus}) {
    return (
        <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-start gap-3">
                <div
                    className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-700 text-base font-extrabold text-white">
                    {bus.number}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate font-bold text-ink">{bus.name}</h3>
                        {bus.live ? <StatusPill tone="green" pulse>Live</StatusPill> :
                            <StatusPill tone="slate">Scheduled</StatusPill>}
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-slate-700 font-semibold">
                       <span className="text-brand-700"> {bus.from}</span> <ArrowRight className="size-3.5 shrink-0"/> <span>{bus.to}</span>
                    </p>
                </div>
            </div>

            {/*! time line*/}

            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <div>
                    <p className="text-[11px] font-semibold uppercase text-slate-500">Boarding</p>
                    <p className="font-mono text-lg font-bold tabular-nums">{bus.boardingTime}</p>
                </div>
                <div className="flex flex-1 items-center px-3">
                    <span className="h-px flex-1 border-t-2 border-dashed border-slate-300"/>
                    <span className="mx-2 flex items-center gap-1 text-xs font-semibold text-slate-500">
            <MapPin className="size-3.5"/>{bus.stops} stops
          </span>
                    <span className="h-px flex-1 border-t-2 border-dashed border-slate-300"/>
                </div>
                <div className="text-right">
                    <p className="text-[11px] font-semibold uppercase text-slate-500">Arrives</p>
                    <p className="font-mono text-lg font-bold tabular-nums">{bus.arrivalTime}</p>
                </div>
            </div>

            <div className="mt-3 flex gap-2">
                <Link
                    to={`/passenger/route/${bus.id}?from=${encodeURIComponent(bus.sourceIndex)}&to=${encodeURIComponent(bus.destinationIndex)}`}
                    className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-bold text-brand-700 ring-1 ring-slate-200 active:bg-slate-50"
                >
                    <Clock className="size-4"/> Route
                </Link>
                <Link
                    to={`/passenger/track/${bus.id}`}
                    className="flex h-12 flex-[1.5] items-center justify-center gap-1.5 rounded-xl bg-brand-700 text-sm font-bold text-white active:bg-brand-800"
                >
                    <Navigation className="size-4"/> Track Bus
                </Link>
            </div>
        </article>
    )
}
