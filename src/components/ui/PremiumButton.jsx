'use client'

export default function PremiumButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:scale-105 transition transform"
    >
      {children}
    </button>
  )
}