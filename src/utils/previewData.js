// PHASE 1 UI PREVIEW ONLY.
// Static text so the screens can be designed before the backend is wired up.
// Contains NO coordinates — map positions will only ever come from the backend.
// Every import of this file is guarded by `import.meta.env.DEV`, so it is
// tree-shaken out of production builds. Delete it once Phase 5 is done.

export const PREVIEW_DRIVER = {
  name: 'Ravi Kumar',
  bus: { id: 101, number: '42A', registration: 'WB 34 AB 1234' },
  route: { name: 'Kharagpur Station → IIT Main Gate', stops: 8 },
}

export const PREVIEW_BUSES = [
  { id: 101, number: '42A', name: 'City Express', from: 'Kharagpur Station', to: 'IIT Main Gate', departs: '08:15', arrives: '08:50', stops: 8, live: true },
  { id: 102, number: '17', name: 'Campus Shuttle', from: 'Kharagpur Station', to: 'IIT Main Gate', departs: '08:40', arrives: '09:20', stops: 11, live: false },
  { id: 103, number: '42B', name: 'City Express', from: 'Kharagpur Station', to: 'IIT Main Gate', departs: '09:05', arrives: '09:38', stops: 7, live: false },
]

export const PREVIEW_POPULAR_ROUTES = [
  { from: 'Kharagpur Station', to: 'IIT Main Gate' },
  { from: 'Inda Market', to: 'Hijli' },
  { from: 'Gole Bazar', to: 'Prembazar' },
]

export const PREVIEW_STOPS = [
  { name: 'Kharagpur Station', time: '08:15', passed: true },
  { name: 'Gole Bazar', time: '08:22', passed: true },
  { name: 'Inda Market', time: '08:30', passed: false, next: true },
  { name: 'Hijli', time: '08:38', passed: false },
  { name: 'IIT Main Gate', time: '08:50', passed: false },
]
