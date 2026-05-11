'use client'

import { useCallback, useEffect, useState } from 'react'
import { matchService } from '@/lib/services/matchService'
import PetProfileCard from '@/components/pets/PetProfileCard'
import Link from 'next/link'
import { useToast } from '@/context/ToastProvider'

export default function MatchesPage() {
  const { showToast } = useToast()
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  const loadMatches = useCallback(async () => {
    try {
      const res = await matchService.getMatches()
      setMatches(res.data)
    } catch (err) {
      console.error('Failed to load matches:', err)
      showToast({ type: 'info', title: 'No matches yet', message: 'Keep discovering pets to make new friends.' })
    }
    setLoading(false)
  }, [showToast])

  useEffect(() => {
    void Promise.resolve().then(loadMatches)
  }, [loadMatches])

  if (loading) return <div className="text-center py-10">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-purple-800 mb-10">Your Matches</h1>
      {matches.length === 0 ? (
        <p className="text-center text-xl text-gray-600">No matches yet. Keep swiping!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {matches.map(match => (
            <Link key={match._id} href={`/chat/${match._id}`}>
              <div className="cursor-pointer transform hover:scale-105 transition">
                <PetProfileCard pet={match.matchedPet} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

