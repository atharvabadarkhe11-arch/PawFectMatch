'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { FaCheckCircle, FaMapMarkerAlt, FaMars, FaShieldAlt, FaVenus } from 'react-icons/fa'

export default function PetProfileCard({ pet }) {
  const [isHovered, setIsHovered] = useState(false)

  if (!pet) return null

  const temperament = Array.isArray(pet.temperament) ? pet.temperament : []
  const age = pet.age ?? pet.ageYears ?? 'N/A'
  const type = pet.type ?? pet.species ?? 'Pet'
  const isVaccinated = Boolean(pet.vaccinated ?? pet.isVaccinated)

  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative h-72 overflow-hidden">
        <Image
          src={pet.photos?.[0] || pet.profileImageUrl || '/pets/default-pet.png'}
          alt={pet.name || 'Pet profile'}
          fill
          sizes="(max-width: 768px) 100vw, 384px"
          className="object-cover transition-transform duration-700"
          style={{ transform: isHovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-700 shadow-sm">
          <FaCheckCircle aria-hidden="true" />
          Verified
        </div>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2 className="text-3xl font-extrabold leading-tight">{pet.name}, {age}</h2>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-white/90">
            {pet.gender === 'Male' ? <FaMars aria-hidden="true" /> : <FaVenus aria-hidden="true" />}
            <span>{pet.gender}</span>
            <span className="text-white/50">|</span>
            <span>{pet.breed} {type}</span>
          </p>
        </div>
      </div>

      <div className="space-y-4 p-5">
        {temperament.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {temperament.slice(0, 4).map(t => (
              <span key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-700">
                {t}
              </span>
            ))}
          </div>
        )}

        {pet.bio && <p className="line-clamp-3 text-sm leading-6 text-gray-600">{pet.bio}</p>}

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-md bg-purple-50 p-3 text-purple-700">
            <p className="font-bold">Distance</p>
            <p className="mt-1 flex items-center gap-1 text-purple-600"><FaMapMarkerAlt aria-hidden="true" /> 2.3 km</p>
          </div>
          <div className={`rounded-md p-3 ${isVaccinated ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
            <p className="font-bold">Health</p>
            <p className="mt-1 flex items-center gap-1"><FaShieldAlt aria-hidden="true" /> {isVaccinated ? 'Vaccinated' : 'Ask owner'}</p>
          </div>
        </div>
      </div>
    </motion.article>
  )
}


