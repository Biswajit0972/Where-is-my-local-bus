
import { useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

import StopTimeline from '../../components/bus/StopTimeline';
import PageHeader from '../../components/common/PageHeader';
import Loading from '../../components/common/Loading.jsx';

import { routesByBusIdWithFromAndTo } from '../../services/busService.js';

export default function RouteDetails() {
    const { busId } = useParams();
    const [params] = useSearchParams();

    const fromIdx = params.get('from');
    const destIdx = params.get('to');

    const [bus, setBus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchStops() {
            try {
                setLoading(true);
                setError(null);

                const res = await routesByBusIdWithFromAndTo(
                    busId,
                    fromIdx,
                    destIdx
                );

                setBus(res);
            } catch (error) {
                console.error(error);
                setError(error.message);
                setBus(null);
            } finally {
                setLoading(false);
            }
        }

        fetchStops();
    }, [busId, fromIdx, destIdx]);

    if (loading) {
        return <Loading />;
    }

    if (error || !bus) {
        return (
            <div className="p-6 text-center">
                <p>{error || 'Bus not found'}</p>
            </div>
        );
    }

    return (
        <>
            <PageHeader
                back
                title={`Bus ${bus.number} route`}
                subtitle={bus.name}
            />

            <div className="m-4 rounded-3xl bg-white p-5 ring-1 ring-slate-200">
                {bus.route?.length > 0 ? (
                    <StopTimeline stops={bus.route} />
                ) : (
                    <p>No stops found.</p>
                )}
            </div>
        </>
    );
}
