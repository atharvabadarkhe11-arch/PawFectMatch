'use client'

export default function SuperLikeButton({ onSuperLike }) {
  return (
    <button
      onClick={onSuperLike}
      className="bg-blue-500 text-white w-14 h-14 rounded-full shadow-lg hover:bg-blue-600 transition flex items-center justify-center text-2xl"
    >
      ⭐
    </button>
  )
}