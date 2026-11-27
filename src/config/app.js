// Central runtime config. Everything comes from VITE_* env vars so the
// frontend can be pointed at your real Spring Boot backend without code edits.

const num = (value, fallback) => {
  const n = Number(value)
  return Number.isFinite(n) && n > 0 ? n : fallback
}

export const APP_CONFIG = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  wsUrl: import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws',
  // Template only — the real destination must match the backend.
  busTopicTemplate: import.meta.env.VITE_WS_BUS_TOPIC || '/topic/buses/{busId}/location',

  gps: {
    sendIntervalMs: num(import.meta.env.VITE_GPS_SEND_INTERVAL_MS, 5000),
    minDistanceM: num(import.meta.env.VITE_GPS_MIN_DISTANCE_M, 15),
    maxAccuracyM: num(import.meta.env.VITE_GPS_MAX_ACCURACY_M, 100),
    watchOptions: { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 },
  },

  // A passenger-side location older than this is shown as "stale".
  staleAfterMs: 60_000,
}

export const busTopic = (busId) =>
  APP_CONFIG.busTopicTemplate.replace('{busId}', encodeURIComponent(String(busId)))
