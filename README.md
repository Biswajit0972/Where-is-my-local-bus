# Where Is My Bus? — React Frontend

Real-time bus tracking using the driver's Android phone GPS. React + Vite + Tailwind, JavaScript only. The Spring Boot backend is a separate project.

## Phase 1 setup (how this project was created)

```bash
npm create vite@latest where-is-my-bus -- --template react
cd where-is-my-bus
npm install
npm install react-router-dom axios lucide-react @vis.gl/react-google-maps @stomp/stompjs sockjs-client
npm install -D tailwindcss @tailwindcss/vite
```

Tailwind v4 is set up with the `@tailwindcss/vite` plugin in `vite.config.js` and `@import "tailwindcss"` in `src/index.css`. It needs no `tailwind.config.js`; the theme lives in `@theme` inside `index.css`.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev
```

Open http://localhost:5173. In dev mode the route guards are turned off and the screens show labelled preview text, so you can click through every page without a backend. Both of these are removed from production builds automatically.

### Testing on an Android phone

`npm run dev` listens on your LAN, e.g. `http://192.168.1.20:5173`. **Browsers only allow GPS on HTTPS or `localhost`.** From Phase 4 you'll need one of these:
- `adb reverse tcp:5173 tcp:5173` with USB debugging, then open `localhost:5173` on the phone, or
- an HTTPS tunnel (ngrok, cloudflared), or
- `@vitejs/plugin-basic-ssl` for a self-signed dev certificate.

## Environment variables

Look at `.env.example`. Every `VITE_*` value ends up in the browser bundle, so never put secrets there. Protect the Google Maps key with **HTTP-referrer restrictions** and enable only the Maps JavaScript API. The WebSocket topic (`VITE_WS_BUS_TOPIC`) must match your Spring Boot destination exactly.

## Folder structure

```
src/
  components/
    common/     Button, StatusPill, BottomSheet, PageHeader, EmptyState, ProtectedRoute
    maps/       MapPlaceholder (→ Google Map in Phase 3), MapControls
    bus/        BusCard, StopTimeline
    tracking/   GPS/Network/Live status pills, InfoTile, BackgroundLimitNotice
  pages/
    auth/       Login
    driver/     DriverDashboard, DriverLiveMap
    passenger/  PassengerHome, SearchResults, RouteDetails, LiveTracking, TrackingTab, Account
    Landing.jsx, NotFound.jsx
  services/     api.js (Axios + JWT interceptor), authService, busService, trackingService
  hooks/        useDriverGPS, useBusTracking, useWebSocket (Phase 1 stubs), useOnlineStatus
  context/      AuthContext.jsx
  config/       app.js (API/WS/GPS settings), maps.js
  utils/        constants, format, geo (coordinate validation + haversine), storage, previewData (dev only)
  layouts/      DriverLayout, PassengerLayout (bottom nav)
```

## Routes

| Path | Screen | Access |
|---|---|---|
| `/` | Role chooser | public |
| `/login?role=driver` | Sign in | public |
| `/driver` | Driver dashboard | DRIVER |
| `/driver/map` | Driver live map | DRIVER |
| `/passenger` | Search home (bottom nav) | public |
| `/passenger/search` | Bus results | public |
| `/passenger/route/:busId` | Route stops | public |
| `/passenger/track/:busId` | Live tracking map | PASSENGER |

## Important: background GPS limitation

This is a web app/PWA. **A browser can't guarantee continuous GPS.** Android may pause or throttle `watchPosition` when the screen locks, when the driver switches apps, or when battery saver kicks in. Passengers then stop getting updates until the driver brings the page back to the front. The driver dashboard tells drivers this. Mitigations (Screen Wake Lock API, a "stale" indicator for passengers) come in later phases, but they reduce the problem without solving it. For reliable background tracking you'll need a native Android app (or a Capacitor wrapper) with a **foreground location service**.

## Phases

1. ✅ Project setup and mobile UI
2. Driver login and dashboard (JWT, real route guards)
3. Google Maps integration
4. Driver GPS via Geolocation API
5. Axios → Spring Boot location API
6. WebSocket / STOMP
7. Passenger live tracking
8. Android browser testing
9. Error handling and optimization
