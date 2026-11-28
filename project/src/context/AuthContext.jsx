import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import { tokenStorage } from '../utils/tokenStorage'
import { extractRole, extractUserId, extractUsername, isTokenExpired } from '../utils/jwt'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const hydrate = useCallback(() => {
    const stored = tokenStorage.get()
    if (stored && !isTokenExpired(stored)) {
      setToken(stored)
      setUser({
        id: extractUserId(stored),
        username: extractUsername(stored),
        role: extractRole(stored),
      })
    } else {
      tokenStorage.clear()
      setToken(null)
      setUser(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    hydrate()
  }, [hydrate])

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials)
    const jwt = data.token
    if (!jwt) throw new Error('Authentication succeeded but no token was returned.')
    const role = String(data.role || extractRole(jwt) || '').replace(/^ROLE_/, '').toUpperCase()
    if (!['CLIENT', 'AGENT', 'ADMIN'].includes(role)) {
      throw new Error('The authentication response did not include a supported role.')
    }

    tokenStorage.set(jwt)
    setToken(jwt)
    setUser({
      id: extractUserId(jwt),
      username: data.username || extractUsername(jwt),
      role,
    })
    return { token: jwt, role }
  }, [])

  const register = useCallback(async (payload) => authService.register(payload), [])

  const logout = useCallback(() => {
    tokenStorage.clear()
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      token,
      user,
      role: user?.role || null,
      isAuthenticated: !!token && !isTokenExpired(token),
      loading,
      login,
      register,
      logout,
      refresh: hydrate,
    }),
    [token, user, loading, login, register, logout, hydrate],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
