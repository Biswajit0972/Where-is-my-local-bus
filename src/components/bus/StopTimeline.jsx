export default function StopTimeline({stops}) {
    // stops = [
    //     {
    //         stationId: "ST01",
    //         name: "Ghatal",
    //         arrival: null,
    //         departure: "08:00",
    //         passed: true,
    //         next: false
    //     },
    //     {
    //         stationId: "ST02",
    //         name: "Daspur",
    //         arrival: "08:15",
    //         departure: "08:17",
    //         expectedArrival: "08:18",
    //         expectedDeparture: "08:20",
    //         passed: false,
    //         next: true
    //     },
    //     {
    //         stationId: "ST03",
    //         name: "Sultan Nagar",
    //         arrival: "08:25",
    //         departure: "08:27",
    //         passed: false,
    //         next: false
    //     },
    //     {
    //         stationId: "ST04",
    //         name: "Panskura",
    //         arrival: "08:50",
    //         departure: null,
    //         passed: false,
    //         next: false
    //     }
    // ];
    return (

        <ol className="relative">
            {stops.map((s, i) => {
                const last = i === stops.length - 1;
                const first = i === 0;

                return (
                    <li key={s.stationId || s.name} className="relative flex gap-3 pb-6">

                        {!last && (
                            <span
                                className={`absolute left-2.25 top-5 h-full w-0.5 ${
                                    s.passed ? "bg-brand-600" : "bg-slate-200"
                                }`}
                            />
                        )}

                        {/* Timeline dot */}
                        <span
                            className={`relative z-10 mt-0.5 size-5 shrink-0 rounded-full border-[3px] ${
                                s.next
                                    ? "border-brand-600 bg-white ring-4 ring-brand-100"
                                    : s.passed
                                        ? "border-brand-600 bg-brand-600"
                                        : "border-slate-300 bg-white"
                            }`}
                        />

                        {/* Station details */}
                        <div className="flex min-w-0 flex-1 items-start justify-between gap-3">

                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
              <span
                  className={`text-sm ${
                      s.next
                          ? "font-bold text-brand-800"
                          : s.passed
                              ? "font-medium text-slate-500"
                              : "font-semibold text-ink"
                  }`}
              >
                {s.name}
              </span>

                                    {s.next && (
                                        <span
                                            className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                  NEXT STOP
                </span>
                                    )}

                                    {s.passed && (
                                        <span className="text-[10px] font-semibold text-emerald-600">
                  PASSED
                </span>
                                    )}
                                </div>
                            </div>

                            {/* Static scheduled timings */}
                            <div className="shrink-0 space-y-2 text-right flex gap-2">

                                {!first && (
                                    <div>
                                        <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                                            Arrival
                                        </p>
                                        <p className="font-mono text-xs font-semibold text-slate-600">
                                            {s.arrival || "--:--"}
                                        </p>
                                    </div>
                                )}

                                {!last && (
                                    <div>
                                        <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                                            Departure
                                        </p>
                                        <p className="font-mono text-xs font-semibold text-slate-600">
                                            {s.departure || "--:--"}
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>
                    </li>
                );
            })}
        </ol>
    )
}
