import api from './api'

// Implemented in Phase 2 (driver bus) and Phase 7 (passenger search).
export const busService = {
  getMyAssignedBus: () => api.get('/driver/bus').then((r) => r.data),
  searchBuses: (params) => api.get('/buses/search', { params }).then((r) => r.data),
  getBusRoute: (busId) => api.get(`/buses/${busId}/route`).then((r) => r.data),
}
