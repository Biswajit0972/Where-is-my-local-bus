import { SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import BusCard from '../../components/bus/BusCard'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/common/PageHeader'
import { PREVIEW_BUSES } from '../../utils/previewData'
import {useEffect, useState} from "react";
import {filterBuses} from "../../services/busService.js";
import Loading from "../../components/common/Loading.jsx";

export default function SearchResults() {
  const [params] = useSearchParams();
  let from = params.get('from').split(',')[0];
  const to = params.get('to');
  const [loading,setLoading] = useState(false);
const [buses, setBuses] = useState(() => import.meta.env.DEV && from && to ? PREVIEW_BUSES : []);

    useEffect(() => {
      async function fetchData() {
         try {
           const result =  await filterBuses(from, to);
           setBuses(result);
           setLoading(false);
         }catch (e) {
             console.error(e);
         }finally {
             setLoading(false);
         }
      }

      fetchData();
  }, [from, to]);


  return (
    <>
      <PageHeader
        title={from && to ? `${from} → ${to}` : 'Find a bus'}
        subtitle={from && to ? `${buses.length} buses today` : 'Search from the Home tab'}
        back={true}
      />
      <div className="space-y-3 p-4">
        {
            loading ? (<Loading/>) : (buses.length === 0 ? (
                <EmptyState icon={SearchX} title="No buses to show" message="Enter a source and destination on the Home tab." />
            ) : (
                buses.map((bus) => <BusCard key={bus.id} bus={{...bus, from, to}} />)
            ))
        }
      </div>
    </>
  )
}
