'use client'

import { FaPaw, FaSearch } from 'react-icons/fa'
import MatchSuggestion from '@/components/match/MatchSuggestion'
import MatchControls from '@/components/match/MatchControls'

export default function SwipeTab({ suggestions, currentIndex, onLike, onDislike }) {
  if (suggestions.length === 0 || currentIndex >= suggestions.length) {
    return (
      <div className="py-20">
        <div className="mx-auto max-w-xl rounded-lg border border-dashed border-purple-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-600">
            <FaSearch size={22} aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-3xl font-extrabold text-purple-950">No more suggestions today</h2>
          <p className="mt-3 text-gray-600">Check Discover for more pets or come back later for fresh matches.</p>
        </div>
      </div>
    )
  }

  const currentPet = suggestions[currentIndex]

  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
        <div className="relative mx-auto w-full max-w-md">
          <MatchSuggestion pet={currentPet} />
          <MatchControls
            onLike={() => onLike(currentPet._id)}
            onDislike={onDislike}
          />
        </div>
        <aside className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-purple-600">
            <FaPaw aria-hidden="true" />
            <p className="text-sm font-bold uppercase tracking-wide">Match tip</p>
          </div>
          <h3 className="mt-4 text-2xl font-extrabold text-purple-950">Look for compatible energy</h3>
          <p className="mt-3 text-gray-600">
            Age, temperament, and vaccination status help you choose safer playmates for your pet.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-md bg-gray-50 p-3">
              <p className="font-bold text-gray-900">Suggestion</p>
              <p className="text-gray-500">{Math.min(currentIndex + 1, suggestions.length)} of {suggestions.length}</p>
            </div>
            <div className="rounded-md bg-gray-50 p-3">
              <p className="font-bold text-gray-900">Mode</p>
              <p className="text-gray-500">Quick match</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

