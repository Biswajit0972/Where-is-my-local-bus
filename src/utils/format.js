export const formatTime = (value) => {
  if (!value) return '—'
  const d = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export const formatDuration = (ms) => {
  if (!ms || ms < 0) return '00:00:00'
  const s = Math.floor(ms / 1000)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`
}

export const formatCoord = (n) => (typeof n === 'number' ? n.toFixed(6) : '—')

export const formatAccuracy = (m) => (typeof m === 'number' ? `±${Math.round(m)} m` : '—')

export const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
};