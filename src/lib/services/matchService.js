const API_BASE = '/api'

export const matchService = {
  getSuggestions: async () => {
    const res = await fetch(`${API_BASE}/match/suggestions`, {
      credentials: 'include',
    })
    if (!res.ok) throw new Error('No suggestions')
    return res.json()
  },

  likePet: async (likedPetId) => {
    const res = await fetch(`${API_BASE}/match/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ likedPetId }),
    })
    return res.json()
  },

  getMatches: async () => {
    const res = await fetch(`${API_BASE}/match`, {
      credentials: 'include',
    })
    if (!res.ok) throw new Error('No matches')
    return res.json()
  },

  // New: Real-time search
  searchPets: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.q) params.append('q', filters.q)
    if (filters.type && filters.type !== 'All') params.append('type', filters.type)
    if (filters.gender && filters.gender !== 'All') params.append('gender', filters.gender)
    if (filters.minAge) params.append('minAge', filters.minAge)
    if (filters.maxAge) params.append('maxAge', filters.maxAge)
    if (filters.temperament?.length > 0) {
      filters.temperament.forEach(t => params.append('temperament', t))
    }

    const res = await fetch(`${API_BASE}/pets/search?${params}`, {
      credentials: 'include',
    })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.message || 'Search failed')
    }
    return res.json()
  },

  // Reuse like for friend request
  sendFriendRequest: async (petId) => {
    const res = await fetch(`${API_BASE}/match/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ likedPetId: petId }),
    })
    return res.json()
  },
}