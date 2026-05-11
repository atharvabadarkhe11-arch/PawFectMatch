'use client'

import Image from 'next/image'
import { FaCheckCircle, FaMapMarkerAlt, FaMars, FaShieldAlt, FaVenus } from 'react-icons/fa'

export default function MatchSuggestion({ pet }) {
  if (!pet) return null

  const temperament = Array.isArray(pet.temperament) ? pet.temperament : []
  const genderIcon = pet.gender === 'Male' ? <FaMars aria-hidden="true" /> : <FaVenus aria-hidden="true" />

  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl">
      <div className="relative h-[28rem]">
        <Image
          src={pet.photos?.[0] || pet.profileImageUrl || '/pets/default-pet.png'}
          alt={pet.name || 'Pet profile'}
          fill
          sizes="(max-width: 768px) 100vw, 420px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-emerald-700 shadow-sm">
          <FaCheckCircle aria-hidden="true" />
          Verified
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl font-extrabold">{pet.name}, {pet.age}</h2>
              <p className="mt-2 flex items-center gap-2 text-base text-white/90">
                {genderIcon}
                <span>{pet.gender}</span>
                <span className="text-white/50">|</span>
                <span>{pet.breed} {pet.type}</span>
              </p>
            </div>
            <div className="rounded-md bg-white/15 px-3 py-2 text-right backdrop-blur">
              <p className="text-xs text-white/70">Nearby</p>
              <p className="flex items-center gap-1 text-sm font-bold"><FaMapMarkerAlt aria-hidden="true" /> 2 km</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        {temperament.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {temperament.slice(0, 5).map(t => (
              <span key={t} className="rounded-full bg-purple-50 px-3 py-1 text-sm font-semibold text-purple-700">
                {t}
              </span>
            ))}
          </div>
        )}
        {pet.bio && <p className="line-clamp-3 text-gray-600">{pet.bio}</p>}
        <div className="flex items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          <FaShieldAlt aria-hidden="true" />
          Profile details reviewed
        </div>
      </div>
    </article>
  )
}


