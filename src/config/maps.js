// Google Maps configuration. The key is read from the environment and is
// visible in the browser bundle by design — protect it with HTTP-referrer
// restrictions and enable only "Maps JavaScript API" in Google Cloud Console.

export const MAPS_CONFIG = {
  apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  mapId: import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || undefined,
  defaultZoom: 15,
  // Neutral fallback camera used only before a real location is known.
  // Replace with your service area's centre. This is NOT a bus position.
  defaultCenter: { lat: 20.5937, lng: 78.9629 },
  gestureHandling: 'greedy', // one-finger pan on mobile
  disableDefaultUI: true, // we render our own touch-friendly controls
}

export const hasMapsKey = () => MAPS_CONFIG.apiKey.length > 0
