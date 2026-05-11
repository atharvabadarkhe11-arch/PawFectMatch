const API_BASE = '/api'

export const petService = {
  createOrUpdate: async (petData) => {
    const res = await fetch(`${API_BASE}/pets`, {  // POST to /api/pets
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(petData),
    })
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || 'Failed to save pet')
    }
    return res.json()
  },

  uploadPhoto: async (file) => {
    const formData = new FormData()
    formData.append('photo', file)

    const res = await fetch(`${API_BASE}/pets/upload`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.error || data.message || 'Failed to upload photo')
    }
    return data
  },

  getMyPet: async () => {
    const res = await fetch(`${API_BASE}/pets/my`, {  // GET to /api/pets/my
      method: 'GET',
      credentials: 'include',
    })
    if (!res.ok) {
      if (res.status === 401) return null
      throw new Error('Failed to fetch pet')
    }
    return res.json()
  },
}

