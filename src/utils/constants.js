export const ROLES = Object.freeze({
  DRIVER: 'DRIVER',
  PASSENGER: 'PASSENGER',
})

export const TRIP_STATUS = Object.freeze({
  IDLE: 'IDLE',
  STARTING: 'STARTING',
  ACTIVE: 'ACTIVE',
  ENDING: 'ENDING',
  COMPLETED: 'COMPLETED',
})

export const GPS_STATUS = Object.freeze({
  OFF: 'OFF',
  REQUESTING: 'REQUESTING',
  ACTIVE: 'ACTIVE',
  WEAK: 'WEAK', // fix received but accuracy above threshold
  DENIED: 'DENIED',
  UNAVAILABLE: 'UNAVAILABLE',
  UNSUPPORTED: 'UNSUPPORTED',
})

export const CONNECTION_STATUS = Object.freeze({
  DISCONNECTED: 'DISCONNECTED',
  CONNECTING: 'CONNECTING',
  CONNECTED: 'CONNECTED',
  RECONNECTING: 'RECONNECTING',
  ERROR: 'ERROR',
})

export const STORAGE_KEYS = Object.freeze({
  TOKEN: 'wimb.token',
  USER: 'wimb.user',
  RECENT_SEARCHES: 'wimb.recentSearches',
})
