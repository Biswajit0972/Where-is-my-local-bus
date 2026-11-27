import { CONNECTION_STATUS } from '../utils/constants'

// Phase 6: STOMP client over SockJS with JWT connect headers, reconnect
// back-off and subscription cleanup.
export function useWebSocket() {
  return {
    status: CONNECTION_STATUS.DISCONNECTED,
    subscribe: () => () => {},
    connect: () => {},
    disconnect: () => {},
  }
}
