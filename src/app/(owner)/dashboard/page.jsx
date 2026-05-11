'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { petService } from '@/lib/services/petService'
import { matchService } from '@/lib/services/matchService'
import LoadingSpinner from '@/components/common/LoadingSpinner'

import DashboardHeader from '@/components/dashboard/DashboardHeader'
import DashboardTabs from '@/components/dashboard/DashboardTabs'
import SwipeTab from '@/components/dashboard/SwipeTab'
import SearchTab from '@/components/dashboard/SearchTab'
import MatchesTab from '@/components/dashboard/MatchesTab'
import { useToast } from '@/context/ToastProvider'

export default function DashboardPage() {
  const router = useRouter()
  const { showToast } = useToast()
  const pathname = usePathname()
  const [myPet, setMyPet] = useState(null)
  const [activeTab, setActiveTab] = useState(() => (
    pathname.startsWith('/discover') || pathname.startsWith('/search') ? 'search' : 'swipe'
  ))
  const [suggestions, setSuggestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [searchResults, setSearchResults] = useState([])
  const [matches, setMatches] = useState([])
  const [pendingRequests, setPendingRequests] = useState(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const petRes = await petService.getMyPet()
        if (!petRes.pet) {
          router.push('/profile')
          return
        }
        setMyPet(petRes.pet)

        const suggRes = await matchService.getSuggestions()
        setSuggestions(suggRes.data || [])

        const matchRes = await matchService.getMatches()
        setMatches(matchRes.data || [])
      } catch (err) {
        console.error('Dashboard load error:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [router])

  const handleLike = async (petId) => {
    try {
      const res = await matchService.likePet(petId)
      if (res.mutual) {
        showToast({ type: 'success', title: 'It\'s a match!', message: 'You are now friends.' })
        const matchRes = await matchService.getMatches()
        setMatches(matchRes.data || [])
      } else {
        setPendingRequests(prev => new Set(prev).add(petId))
      }
    } catch (err) {
      console.error(err)
    }
    setCurrentIndex(prev => prev + 1)
  }

  const handleSearch = async (filters) => {
    setLoading(true)
    try {
      // Client-side filtering for now (fast, no extra API)
      const filtered = suggestions.filter(pet => {
        if (filters.type !== 'All' && pet.type !== filters.type) return false
        if (filters.gender !== 'All' && pet.gender !== filters.gender) return false
        if (filters.minAge && pet.age < Number(filters.minAge)) return false
        if (filters.maxAge && pet.age > Number(filters.maxAge)) return false
        if (filters.temperament.length > 0 && 
            !filters.temperament.some(t => pet.temperament.includes(t))) return false
        return true
      })
      setSearchResults(filtered)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <DashboardHeader myPet={myPet} />
      <DashboardTabs 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        matchesCount={matches.length} 
      />

      <div className="max-w-6xl mx-auto px-4">
        {activeTab === 'swipe' && (
          <SwipeTab
            suggestions={suggestions}
            currentIndex={currentIndex}
            onLike={handleLike}
            onDislike={() => setCurrentIndex(prev => prev + 1)}
          />
        )}

        {activeTab === 'search' && (
          <SearchTab
            onSearch={handleSearch}
            searchResults={searchResults}
            pendingRequests={pendingRequests}
            matches={matches}
            onSendRequest={handleLike}
          />
        )}

        {activeTab === 'matches' && (
          <MatchesTab matches={matches} />
        )}
      </div>
    </div>
  )
}



