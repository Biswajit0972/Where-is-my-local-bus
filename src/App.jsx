import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/common/ProtectedRoute'
import DriverLayout from './layouts/DriverLayout'
import PassengerLayout from './layouts/PassengerLayout'
import Landing from './pages/Landing'
import NotFound from './pages/NotFound'
import Login from './pages/auth/Login'
import DriverDashboard from './pages/driver/DriverDashboard'
import DriverLiveMap from './pages/driver/DriverLiveMap'
import Account from './pages/passenger/Account'
import LiveTracking from './pages/passenger/LiveTracking'
import PassengerHome from './pages/passenger/PassengerHome'
import RouteDetails from './pages/passenger/RouteDetails'
import SearchResults from './pages/passenger/SearchResults'
import TrackingTab from './pages/passenger/TrackingTab'
import { ROLES } from './utils/constants'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Driver — DRIVER role only */}
      <Route element={<ProtectedRoute allow={[ROLES.DRIVER]} />}>
        <Route path="/driver" element={<DriverLayout />}>
          <Route index element={<DriverDashboard />} />
          <Route path="map" element={<DriverLiveMap />} />
        </Route>
      </Route>

      {/* Passenger — browsing is public; live tracking requires auth */}
      <Route path="/passenger" element={<PassengerLayout />}>
        <Route index element={<PassengerHome />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="route/:busId" element={<RouteDetails />} />
        <Route path="tracking" element={<TrackingTab />} />
        <Route path="account" element={<Account />} />
      </Route>
      <Route element={<ProtectedRoute allow={[ROLES.PASSENGER]} />}>
        <Route path="/passenger/track/:busId" element={<LiveTracking />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
