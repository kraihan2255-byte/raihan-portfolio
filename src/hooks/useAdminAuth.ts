import { useState, useCallback } from 'react'

const SESSION_KEY = 'admin-authenticated'

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem(SESSION_KEY) === 'true'
  })
  const [error, setError] = useState<string | null>(null)

  const login = useCallback((password: string) => {
    const expected = import.meta.env.VITE_ADMIN_PASSWORD as string | undefined
    if (!expected) {
      setError('Admin password not configured. Set VITE_ADMIN_PASSWORD in .env.')
      return false
    }
    if (password === expected) {
      sessionStorage.setItem(SESSION_KEY, 'true')
      setIsAuthenticated(true)
      setError(null)
      return true
    }
    setError('Incorrect password.')
    return false
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY)
    setIsAuthenticated(false)
  }, [])

  return { isAuthenticated, login, logout, error }
}
