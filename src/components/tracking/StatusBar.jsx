import { Satellite, Wifi, WifiOff, Radio } from 'lucide-react'
import StatusPill from '../common/StatusPill'
import { CONNECTION_STATUS, GPS_STATUS } from '../../utils/constants'

const GPS_VIEW = {
  [GPS_STATUS.OFF]: ['slate', 'GPS off'],
  [GPS_STATUS.REQUESTING]: ['blue', 'Locating…'],
  [GPS_STATUS.ACTIVE]: ['green', 'GPS active'],
  [GPS_STATUS.WEAK]: ['amber', 'Weak GPS'],
  [GPS_STATUS.DENIED]: ['red', 'GPS denied'],
  [GPS_STATUS.UNAVAILABLE]: ['red', 'No GPS'],
  [GPS_STATUS.UNSUPPORTED]: ['red', 'Unsupported'],
}

const WS_VIEW = {
  [CONNECTION_STATUS.DISCONNECTED]: ['slate', 'Live off'],
  [CONNECTION_STATUS.CONNECTING]: ['blue', 'Connecting'],
  [CONNECTION_STATUS.CONNECTED]: ['green', 'Live'],
  [CONNECTION_STATUS.RECONNECTING]: ['amber', 'Reconnecting'],
  [CONNECTION_STATUS.ERROR]: ['red', 'Live error'],
}

export function GpsPill({ status }) {
  const [tone, label] = GPS_VIEW[status] ?? GPS_VIEW[GPS_STATUS.OFF]
  return <StatusPill tone={tone} icon={Satellite}>{label}</StatusPill>
}

export function NetworkPill({ online }) {
  return online ? (
    <StatusPill tone="green" icon={Wifi}>Online</StatusPill>
  ) : (
    <StatusPill tone="red" icon={WifiOff}>Offline</StatusPill>
  )
}

export function LivePill({ status }) {
  const [tone, label] = WS_VIEW[status] ?? WS_VIEW[CONNECTION_STATUS.DISCONNECTED]
  return (
    <StatusPill tone={tone} icon={tone === 'green' ? undefined : Radio} pulse={tone === 'green'}>
      {label}
    </StatusPill>
  )
}
