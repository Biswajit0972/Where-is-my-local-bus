import api from './api'

// Implemented in Phase 5. The backend must derive the bus from the JWT and
// verify an active trip — busId in the body is informational only.
export const trackingService = {
  startTrip: () => api.post('/driver/trip/start').then((r) => r.data),
  sendLocation: (payload) => api.post('/driver/location', payload).then((r) => r.data),
  endTrip: () => api.post('/driver/trip/end').then((r) => r.data),
}
