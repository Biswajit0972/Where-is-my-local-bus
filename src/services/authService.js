import api from './api'

// Endpoint paths are placeholders — align them with the Spring Boot
// controller in Phase 2.
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data),
}
