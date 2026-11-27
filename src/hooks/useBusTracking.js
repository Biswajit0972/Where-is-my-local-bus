import { CONNECTION_STATUS } from '../utils/constants'

// Phase 7: subscribes to the configured bus topic, validates messages,
// drops out-of-order/stale updates and exposes the latest bus position.
// eslint-disable-next-line no-unused-vars
export function useBusTracking(busId) {
  return {
    busPosition: null, // { lat, lng, timestamp } — only ever from the backend
    lastUpdated: null,
    isStale: false,
    connection: CONNECTION_STATUS.DISCONNECTED,
  }
}
