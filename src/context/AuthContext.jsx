import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { setUnauthorizedHandler } from '../services/api'
import { STORAGE_KEYS } from '../utils/constants'
import { storage } from '../utils/storage'

// Phase 1: state shape and API only. Real login against Spring Boot is
// wired up in Phase 2.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get(STORAGE_KEYS.USER))
  const [token, setToken] = useState(() => storage.get(STORAGE_KEYS.TOKEN))

  const saveSession = useCallback((nextToken, nextUser) => {
    storage.set(STORAGE_KEYS.TOKEN, nextToken)
    storage.set(STORAGE_KEYS.USER, nextUser)
    setToken(nextToken)
    setUser(nextUser)
  }, [])

  const logout = useCallback(() => {
    storage.remove(STORAGE_KEYS.TOKEN)
    storage.remove(STORAGE_KEYS.USER)
    setToken(null)
    setUser(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  const value = useMemo(
    () => ({
      user,
      token,
      role: user?.role ?? null,
      isAuthenticated: Boolean(token),
      saveSession,
      logout,
    }),
    [user, token, saveSession, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
