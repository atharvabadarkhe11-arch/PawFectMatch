'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '@/lib/services/authService'

// 1. Create the context
const AuthContext = createContext()

// 2. Custom hook to use the auth context (THIS IS WHAT WAS MISSING!)
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// 3. The provider component (default export)
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await authService.getCurrentUser()
        setUser(res.user)
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    loadUser()
  }, [])

  const login = async (email, password) => {
    const res = await authService.login(email, password)
    if (res.ok && res.success) {
      setUser(res.user)
    }
    return res
  }

  const register = async (data) => {
    const res = await authService.register(data)
    if (res.ok && res.success) {
      setUser(res.user)
    }
    return res
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
    window.location.href = '/login'
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
