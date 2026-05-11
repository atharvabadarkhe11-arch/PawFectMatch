'use client'

import { useEffect, useMemo, useState } from 'react'
import debounce from 'lodash/debounce'
import { FaFilter, FaSearch, FaUserFriends } from 'react-icons/fa'
import Button from '@/components/common/Button'
import PetProfileCard from '@/components/pets/PetProfileCard'
import { BREEDS, PET_TYPES, TEMPERAMENTS } from '@/lib/utils/constants'
import { matchService } from '@/lib/services/matchService'

export default function SearchTab({ pendingRequests, matches, onSendRequest }) {
  const [filters, setFilters] = useState({
    q: '',
    type: 'All',
    gender: 'All',
    minAge: '',
    maxAge: '',
    temperament: [],
  })
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const breedOptions = filters.type !== 'All' ? BREEDS[filters.type] || [] : []

  const debouncedSearch = useMemo(() => debounce(async (nextFilters) => {
    setLoading(true)
    try {
      const res = await matchService.searchPets(nextFilters)
      setResults(res.data || [])
    } catch (err) {
      console.error(err)
      setResults([])
    }
    setLoading(false)
  }, 450), [])

  useEffect(() => {
    debouncedSearch(filters)
    return () => debouncedSearch.cancel()
  }, [debouncedSearch, filters])

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const toggleTemperament = (value) => {
    setFilters(prev => ({
      ...prev,
      temperament: prev.temperament.includes(value)
        ? prev.temperament.filter(item => item !== value)
        : [...prev.temperament, value],
    }))
  }

  return (
    <div className="py-8 md:py-10">
      <section className="mb-8 rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-purple-600">
              <FaFilter aria-hidden="true" />
              Discover pets
            </div>
            <h2 className="mt-2 text-3xl font-extrabold text-purple-950">Find nearby companions</h2>
          </div>
          <p className="text-sm text-gray-500">{results.length} result{results.length === 1 ? '' : 's'}</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr_0.7fr]">
          <label className="relative block">
            <span className="sr-only">Search pets</span>
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search name, breed, or bio"
              value={filters.q}
              onChange={(e) => updateFilter('q', e.target.value)}
              className="h-12 w-full rounded-md border border-gray-300 pl-11 pr-4 text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
            />
          </label>
          <select value={filters.type} onChange={(e) => updateFilter('type', e.target.value)} className="h-12 rounded-md border border-gray-300 px-3 outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100">
            <option value="All">All pets</option>
            {PET_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
          <select value={filters.gender} onChange={(e) => updateFilter('gender', e.target.value)} className="h-12 rounded-md border border-gray-300 px-3 outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100">
            <option value="All">Any gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input type="number" min="0" placeholder="Min age" value={filters.minAge} onChange={(e) => updateFilter('minAge', e.target.value)} className="h-12 rounded-md border border-gray-300 px-3 outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100" />
          <input type="number" min="0" placeholder="Max age" value={filters.maxAge} onChange={(e) => updateFilter('maxAge', e.target.value)} className="h-12 rounded-md border border-gray-300 px-3 outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100" />
        </div>

        {breedOptions.length > 0 && (
          <div className="mt-4 text-sm text-gray-500">
            Popular {filters.type.toLowerCase()} breeds: {breedOptions.slice(0, 5).join(', ')}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {TEMPERAMENTS.slice(0, 8).map(item => {
            const selected = filters.temperament.includes(item)
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleTemperament(item)}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${selected ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 bg-white text-gray-600 hover:border-purple-200 hover:text-purple-700'}`}
              >
                {item}
              </button>
            )
          })}
        </div>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map(item => <div key={item} className="h-96 animate-pulse rounded-lg bg-gray-100" />)}
        </div>
      ) : results.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
          <FaUserFriends className="mx-auto text-3xl text-gray-400" aria-hidden="true" />
          <h3 className="mt-4 text-2xl font-extrabold text-purple-950">No pets found</h3>
          <p className="mt-2 text-gray-600">Try widening your filters or searching a different breed.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {results.map(pet => {
            const isPending = pendingRequests.has(pet._id)
            const isFriend = matches.some(m => m.matchedPet._id === pet._id)

            return (
              <div key={pet._id} className="text-center">
                <PetProfileCard pet={pet} />
                <div className="mt-4">
                  {isFriend ? (
                    <Button disabled className="rounded-md bg-emerald-600">Friends</Button>
                  ) : isPending ? (
                    <Button disabled className="rounded-md bg-gray-500">Request Sent</Button>
                  ) : (
                    <Button onClick={() => onSendRequest(pet._id)} className="rounded-md bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                      Send Friend Request
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

