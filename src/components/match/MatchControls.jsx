'use client'

import { FaHeart, FaStar, FaTimes } from 'react-icons/fa'
import SuperLikeButton from '@/components/ui/SuperLikeButton'

export default function MatchControls({ onLike, onDislike, onSuperLike }) {
  return (
    <div className="mt-5 flex items-center justify-center gap-5">
      <button
        onClick={onDislike}
        aria-label="Pass on this pet"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-red-100 bg-white text-red-500 shadow-lg transition hover:-translate-y-1 hover:bg-red-50"
      >
        <FaTimes size={22} aria-hidden="true" />
      </button>
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-100 bg-white text-amber-500 shadow-lg transition hover:-translate-y-1 hover:bg-amber-50">
        {onSuperLike ? <SuperLikeButton onSuperLike={onSuperLike} /> : <FaStar size={22} aria-hidden="true" />}
      </div>
      <button
        onClick={onLike}
        aria-label="Like this pet"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-100 bg-white text-emerald-600 shadow-lg transition hover:-translate-y-1 hover:bg-emerald-50"
      >
        <FaHeart size={22} aria-hidden="true" />
      </button>
    </div>
  )
}
