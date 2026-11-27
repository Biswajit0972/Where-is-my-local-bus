import { useParams } from 'react-router-dom'
import StopTimeline from '../../components/bus/StopTimeline'
import PageHeader from '../../components/common/PageHeader'
import { PREVIEW_BUSES, PREVIEW_STOPS } from '../../utils/previewData'

export default function RouteDetails() {
  const { busId } = useParams()
  const bus = import.meta.env.DEV ? PREVIEW_BUSES.find((b) => String(b.id) === busId) : null
  const stops = import.meta.env.DEV ? PREVIEW_STOPS : []

  return (
    <>
      <PageHeader back title={bus ? `Bus ${bus.number} route` : 'Route'} subtitle={bus?.name} />
      <div className="m-4 rounded-3xl bg-white p-5 ring-1 ring-slate-200">
        <StopTimeline stops={stops} />
      </div>
    </>
  )
}
