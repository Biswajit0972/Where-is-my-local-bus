import axios from 'axios'
import { APP_CONFIG } from '../config/app'
import { STORAGE_KEYS } from '../utils/constants'
import { storage } from '../utils/storage'

// Shared Axios instance. Every service uses this so JWT + error handling
// live in one place.
const api = axios.create({
  baseURL: APP_CONFIG.apiBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = storage.get(STORAGE_KEYS.TOKEN)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Listeners (AuthContext) can react to a 401 by logging the user out.
let onUnauthorized = null
export const setUnauthorizedHandler = (fn) => {
  onUnauthorized = fn
}

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && onUnauthorized) onUnauthorized()
    return Promise.reject(error)
  },
)

// Turn any Axios error into a short message suitable for the UI.
export const getErrorMessage = (error) => {
  if (!error) return 'Something went wrong.'
  if (error.code === 'ECONNABORTED') return 'The server took too long to respond.'
  if (!error.response) return 'Cannot reach the server. Check your connection.'
  return error.response.data?.message || `Request failed (${error.response.status}).`
}

export default api
