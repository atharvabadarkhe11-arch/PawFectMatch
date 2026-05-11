'use client'

import Link from 'next/link'
import { FaCommentDots, FaHeart, FaSearch } from 'react-icons/fa'
import PetProfileCard from '@/components/pets/PetProfileCard'

export default function MatchesTab({ matches }) {
  return (
    <div className="py-10 md:py-12">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-purple-600">
            <FaHeart aria-hidden="true" />
            Friends
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-purple-950">Your pet connections</h2>
        </div>
        <Link href="/discover" className="inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-gray-700 transition hover:border-purple-200 hover:text-purple-700">
          <FaSearch aria-hidden="true" />
          Discover more
        </Link>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-lg border border-dashed border-purple-200 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-600">
            <FaHeart aria-hidden="true" />
          </div>
          <h3 className="mt-5 text-2xl font-extrabold text-purple-950">No friends yet</h3>
          <p className="mt-2 text-gray-600">Swipe or search to find compatible playmates.</p>
          <Link href="/discover" className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-sm font-bold text-white transition hover:from-purple-700 hover:to-pink-700">
            <FaSearch aria-hidden="true" />
            Open Discover
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {matches.map(match => (
            <div key={match._id} className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
              <PetProfileCard pet={match.matchedPet} />
              <div className="flex items-center justify-between border-t border-gray-100 p-4">
                <div>
                  <p className="font-bold text-purple-950">Ready for playdates</p>
                  <p className="text-sm text-gray-500">Start a friendly chat.</p>
                </div>
                <Link href="/chat" className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition hover:bg-purple-100" aria-label="Open chat">
                  <FaCommentDots aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

