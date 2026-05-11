'use client'

import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import PetForm from '@/components/pets/PetForm'
import { petService } from '@/lib/services/petService'

type PetProfile = {
  _id?: string
  name: string
  age: number | string
  gender: string
  breed: string
  type: string
  temperament: string[]
  bio?: string
  photos?: string[]
}

type FloatingElementProps = {
  delay: number
  type: 'paw' | 'heart'
}

const TypedPetForm = PetForm as ComponentType<{ initialPet: PetProfile | null }>

// Floating Heart & Paw Animation Component
const FloatingElement = ({ delay, type }: FloatingElementProps) => (
  <motion.div
    animate={{
      y: [0, -50, 0],
      x: [0, 30, -20, 0],
      rotate: type === 'paw' ? [0, 20, -20, 0] : [0, 360],
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
    className={`absolute text-6xl opacity-20 pointer-events-none ${type === 'paw' ? 'text-purple-400' : 'text-pink-400'}`}
  >
    {type === 'paw' ? '🐾' : '💖'}
  </motion.div>
)

export default function ProfilePage() {
  const [pet, setPet] = useState<PetProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPet = async () => {
      try {
        const res = await petService.getMyPet()
        setPet(res.pet || null)
      } catch (err) {
        console.error('Failed to load pet:', err)
        setPet(null)
      } finally {
        setLoading(false)
      }
    }
    loadPet()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="text-6xl"
        >
          🐾
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 relative overflow-hidden">
      {/* Floating Background Elements */}
      <FloatingElement delay={0} type="paw" />
      <FloatingElement delay={3} type="heart" />
      <FloatingElement delay={6} type="paw" />
      <FloatingElement delay={9} type="heart" />

      {/* Main Content */}
      <div className="relative z-10 pt-10 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              {pet ? 'Update Your Pet Profile' : 'Create Your Pet Profile'}
            </h1>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
              {pet
                ? "Keep your pet's info up to date so others can find the perfect playmate!"
                : "Tell us about your furry friend to start matching with other pets 🐾"}
            </p>
          </motion.div>

          {/* Pet Preview Card (if editing) */}
          {pet && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-16"
            >
              <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 max-w-2xl mx-auto border border-white/50">
                <h3 className="text-3xl font-bold text-center text-purple-800 mb-8">Current Profile Preview</h3>
                <div className="flex flex-col items-center">
                  <div className="relative mb-8">
                    <Image
                      src={pet.photos?.[0] || "/pets/default-pet.png"}
                      alt={pet.name}
                      width={200}
                      height={200}
                      className="rounded-full ring-8 ring-purple-200 shadow-xl"
                    />
                    <div className="absolute bottom-0 right-0 bg-green-500 w-8 h-8 rounded-full ring-4 ring-white"></div>
                  </div>
                  <h4 className="text-4xl font-bold text-gray-800">{pet.name}, {pet.age}</h4>
                  <p className="text-2xl text-gray-600 mt-2">{pet.gender} • {pet.breed} {pet.type}</p>
                  {pet.temperament.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-6 justify-center">
                      {pet.temperament.map((t: string) => (
                        <span
                          key={t}
                          className="bg-gradient-to-r from-purple-200 to-pink-200 px-6 py-2 rounded-full text-purple-800 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {pet.bio && <p className="text-lg text-gray-700 mt-8 text-center max-w-md">{pet.bio}</p>}
                </div>
              </div>
            </motion.div>
          )}

          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-10 md:p-16 border border-white/60"
          >
            <h2 className="text-4xl font-bold text-center text-purple-800 mb-12">
              {pet ? 'Edit Details' : 'Tell Us About Your Pet'}
            </h2>
            <TypedPetForm initialPet={pet} />
          </motion.div>

          {/* Fun Tip */}
          {!pet && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-center mt-16"
            >
              <p className="text-xl text-gray-600 italic">
                Tip: Complete your pet&apos;s profile to get better matches!
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 200" className="w-full">
          <path
            fill="#ffffff"
            fillOpacity="0.9"
            d="M0,100L48,120C96,140,192,180,288,170C384,160,480,100,576,90C672,80,768,120,864,140C960,160,1056,160,1152,140C1248,120,1344,80,1392,60L1440,40L1440,200L1392,200C1344,200,1248,200,1152,200C1056,200,960,200,864,200C768,200,672,200,576,200C480,200,384,200,288,200C192,200,96,200,48,200L0,200Z"
          />
        </svg>
      </div>
    </div>
  )
}



