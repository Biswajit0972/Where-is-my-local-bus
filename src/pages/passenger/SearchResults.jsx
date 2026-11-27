import { SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import BusCard from '../../components/bus/BusCard'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/common/PageHeader'
import { PREVIEW_BUSES } from '../../utils/previewData'

export default function SearchResults() {
  const [params] = useSearchParams()
  const from = params.get('from')
  const to = params.get('to')
  // Phase 7: busService.searchBuses({ from, to }) with loading + error states.
  const buses = import.meta.env.DEV && from && to ? PREVIEW_BUSES : []

  return (
    <>
      <PageHeader
        title={from && to ? `${from} → ${to}` : 'Find a bus'}
        subtitle={from && to ? `${buses.length} buses today` : 'Search from the Home tab'}
      />
      <div className="space-y-3 p-4">
        {buses.length === 0 ? (
          <EmptyState icon={SearchX} title="No buses to show" message="Enter a source and destination on the Home tab." />
        ) : (
          buses.map((bus) => <BusCard key={bus.id} bus={bus} />)
        )}
      </div>
    </>
  )
}
