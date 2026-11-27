import { GPS_STATUS } from '../utils/constants'

// Phase 4: watchPosition + clearWatch, accuracy filtering, distance/interval
// throttling, duplicate suppression and error mapping go here.
// Phase 1 returns the idle shape so the UI can be built against it.
export function useDriverGPS() {
  return {
    status: GPS_STATUS.OFF,
    position: null, // { lat, lng, accuracy, timestamp }
    error: null,
    lastSentAt: null,
    start: () => {},
    stop: () => {},
  }
}
