const API_BASE = '/api'

export const authService = {
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',  // Explicit
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    return { ...data, ok: res.ok, status: res.status }
  },

  register: async (data) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',  // Explicit
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    })
    const json = await res.json()
    return { ...json, ok: res.ok, status: res.status }
  },

  getCurrentUser: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, {
      method: 'GET',  // ← Critical: Explicit GET
      credentials: 'include',
    })
    if (!res.ok) {
      throw new Error('Unauthorized or server error')
    }
    return res.json()
  },

  logout: async () => {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',  // Explicit
      credentials: 'include',
    })
  },
}