// import api from './api'
import {buses, stations} from "../utils/demoData.js";
import {toMinutes} from "../utils/format.js";

// Implemented in Phase 2 (driver bus) and Phase 7 (passenger search).
// export const busService = {
//     getMyAssignedBus: () => api.get('/driver/bus').then((r) => r.data),
//     searchBuses: (params) => api.get('/buses/search', {params}).then((r) => r.data),
//     getBusRoute: (busId) => api.get(`/buses/${busId}/route`).then((r) => r.data),
// }


export const filterBuses = async (source, destination) => {
    // simulate delay.
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(1)
        }, 500)
    });

    const normalizedSource = source.trim().toLowerCase();

    const findSource = stations.find((station) => station.name.toLowerCase() === normalizedSource.toLowerCase());

    const normalizedDestination = destination.trim().toLowerCase();
    const findDestination = stations.find((station) => station.name.toLowerCase() === normalizedDestination.toLowerCase());

    if (!findSource || !findDestination) {
        throw new Error("Stations not found")
    }

    const bus = buses.map((bus) => {
        const sourceIndex = bus.route.findIndex(route => route.stationId === findSource.id);
        const destinationIndex = bus.route.findIndex(route => route.stationId === findDestination.id);

        if (sourceIndex === -1 || destinationIndex === -1) {
            return null;
        }

        //! here i have to apply some filter method to know user wants to up or down. this is backend team work (message by Biswajit).

        if (sourceIndex >= destinationIndex) {
            return null;
        }

        const sourceStop = bus.route[sourceIndex];
        const destinationStop = bus.route[destinationIndex];

        return {
            ...bus,
            boardingTime: sourceStop.departure,
            arrivalTime: destinationStop.arrival,
            route: bus.route.slice(sourceIndex, destinationIndex + 1),
            sourceIndex,
            destinationIndex
        }

    }).filter(Boolean).sort((a, b) => toMinutes(a.boardingTime) - toMinutes(b.boardingTime));

    if (bus.length <= 0) {
        throw new Error("bus not found")
    }

    return bus;
}

export const routesByBusId = async (busId) => {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, 1000)
    });


}

export const routesByBusIdWithFromAndTo = async (busId, from, to) => {
    await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, 1000)
    });

    let bus = buses.find((bus) => bus.id === busId);

    if (!bus) {
        throw new Error("bus not found")
    }

    bus = {...bus, route: bus.route.slice(Number(from), Number(to) + 1)};
    return {
        ...bus,
        route: bus.route.map((route) => {
            const station = stations.find(
                (station) => station.id === route.stationId
            );

            return {
                ...route,
                name: station?.name,
                lat: station?.lat,
                lng: station?.lng
            };
        })
    };
}