'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { FaCamera, FaCheck, FaMars, FaPaw, FaSyringe, FaVenus } from 'react-icons/fa'
import Button from '@/components/common/Button'
import { useToast } from '@/context/ToastProvider'
import { petService } from '@/lib/services/petService'
import { PET_TYPES, BREEDS, TEMPERAMENTS } from '@/lib/utils/constants'

const AnimatedCheckbox = ({ checked, onChange, label }) => (
  <motion.label
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="flex cursor-pointer select-none items-center"
  >
    <div className="relative">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <motion.div
        className={`flex h-8 w-8 items-center justify-center rounded-xl border-4 transition-colors ${
          checked ? 'border-purple-600 bg-gradient-to-r from-purple-600 to-pink-600' : 'border-gray-300 bg-white'
        }`}
      >
        {checked && <FaCheck className="h-4 w-4 text-white" aria-hidden="true" />}
      </motion.div>
    </div>
    <span className="ml-4 text-lg font-medium text-gray-700">{label}</span>
  </motion.label>
)

export default function PetForm({ initialPet = null }) {
  const [formData, setFormData] = useState({
    name: initialPet?.name || '',
    type: initialPet?.type || 'Dog',
    breed: initialPet?.breed || '',
    age: initialPet?.age || '',
    gender: initialPet?.gender || 'Male',
    vaccinated: initialPet?.vaccinated || false,
    temperament: initialPet?.temperament || [],
    bio: initialPet?.bio || '',
    photos: initialPet?.photos || [],
  })
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [photoError, setPhotoError] = useState('')
  const router = useRouter()
  const { showToast } = useToast()
  const previewPhoto = formData.photos?.[0] || '/pets/default-pet.png'

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setPhotoError('')

    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('Image must be 5MB or smaller.')
      return
    }

    setUploading(true)
    try {
      const data = await petService.uploadPhoto(file)
      setFormData(prev => ({
        ...prev,
        photos: [data.url, ...(prev.photos || []).filter(photo => photo !== data.url)],
      }))
    } catch (err) {
      setPhotoError(err.message || 'Failed to upload photo.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleTemperament = (temperament) => {
    setFormData(prev => ({
      ...prev,
      temperament: prev.temperament.includes(temperament)
        ? prev.temperament.filter(item => item !== temperament)
        : [...prev.temperament, temperament],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await petService.createOrUpdate(formData)
      showToast({ type: 'success', title: 'Profile saved', message: 'Your pet profile is ready.' })
      router.push('/dashboard')
    } catch {
      showToast({ type: 'error', title: 'Could not save profile', message: 'Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      onSubmit={handleSubmit}
      className="mx-auto max-w-4xl space-y-10"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-12 text-center"
      >
        <div className="relative mb-6 inline-block">
          <Image
            src={previewPhoto}
            alt="Pet Preview"
            width={190}
            height={190}
            className="h-[190px] w-[190px] rounded-full object-cover shadow-2xl ring-8 ring-purple-200"
          />
          <label className="absolute bottom-2 right-2 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl transition hover:from-purple-700 hover:to-pink-700" aria-label="Upload pet photo">
            <FaCamera aria-hidden="true" />
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handlePhotoChange}
              disabled={uploading || loading}
              className="sr-only"
            />
          </label>
        </div>
        <p className="mb-2 text-sm font-semibold text-purple-700">
          {uploading ? 'Uploading photo...' : 'Upload a JPG, PNG, or WEBP image up to 5MB'}
        </p>
        {photoError && <p className="mb-4 text-sm font-semibold text-red-600">{photoError}</p>}
        <h2 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-4xl font-extrabold text-transparent">
          {initialPet ? 'Update Your Pet Profile' : 'Create Your Pet Profile'}
        </h2>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
        <label className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-800">
          <FaPaw className="text-purple-600" aria-hidden="true" />
          Pet Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="e.g., Max"
          className="w-full rounded-2xl border-4 border-purple-200 px-8 py-5 text-xl transition focus:border-purple-500 focus:outline-none"
        />
      </motion.div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <label className="mb-4 block text-2xl font-bold text-gray-800">Pet Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full rounded-2xl border-4 border-purple-200 bg-white px-8 py-5 text-xl focus:border-purple-500"
          >
            {PET_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
          <label className="mb-4 block text-2xl font-bold text-gray-800">Breed</label>
          <select
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            className="w-full rounded-2xl border-4 border-purple-200 bg-white px-8 py-5 text-xl focus:border-purple-500"
          >
            <option value="">Select breed...</option>
            {BREEDS[formData.type].map(breed => <option key={breed} value={breed}>{breed}</option>)}
          </select>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <label className="mb-4 block text-2xl font-bold text-gray-800">Age (years)</label>
          <input
            type="number"
            name="age"
            min="0"
            max="30"
            value={formData.age}
            onChange={handleChange}
            required
            placeholder="e.g., 3"
            className="w-full rounded-2xl border-4 border-purple-200 px-8 py-5 text-xl focus:border-purple-500"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <label className="mb-4 block text-2xl font-bold text-gray-800">Gender</label>
          <div className="flex gap-8">
            {['Male', 'Female'].map(gender => (
              <motion.label key={gender} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                <input
                  type="radio"
                  name="gender"
                  value={gender}
                  checked={formData.gender === gender}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`rounded-2xl border-4 px-8 py-6 text-center text-2xl font-bold transition ${
                  formData.gender === gender
                    ? 'border-purple-600 bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-purple-400'
                }`}
                >
                  <span className="flex items-center justify-center gap-2">
                    {gender === 'Male' ? <FaMars aria-hidden="true" /> : <FaVenus aria-hidden="true" />}
                    {gender}
                  </span>
                </div>
              </motion.label>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="rounded-3xl bg-gradient-to-r from-green-50 to-purple-50 p-8">
        <AnimatedCheckbox
          checked={formData.vaccinated}
          onChange={() => setFormData(prev => ({ ...prev, vaccinated: !prev.vaccinated }))}
          label={<span className="inline-flex items-center gap-2"><FaSyringe className="text-green-600" aria-hidden="true" /> My pet is fully vaccinated</span>}
        />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
        <label className="mb-6 block text-2xl font-bold text-gray-800">Temperament (choose all that apply)</label>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {TEMPERAMENTS.map((temperament, i) => (
            <motion.div key={temperament} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.05 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <label className="block cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.temperament.includes(temperament)}
                  onChange={() => handleTemperament(temperament)}
                  className="sr-only"
                />
                <div className={`rounded-3xl px-6 py-6 text-center shadow-lg transition-all ${
                  formData.temperament.includes(temperament)
                    ? 'scale-105 bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-2xl'
                    : 'bg-white/80 text-gray-800 hover:bg-purple-100'
                }`}
                >
                  <span className="text-xl font-bold">{temperament}</span>
                </div>
              </label>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
        <label className="mb-6 block text-2xl font-bold text-gray-800">Bio (Tell us about your pet!)</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          rows={6}
          placeholder="e.g., Loves long walks, chasing balls, and cuddles on the couch..."
          className="w-full resize-none rounded-3xl border-4 border-purple-200 px-8 py-6 text-xl focus:border-purple-500 focus:outline-none"
        />
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4 }} className="text-center">
        <Button
          type="submit"
          disabled={loading || uploading}
          className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-16 py-6 text-2xl font-bold shadow-2xl transition duration-300 hover:scale-105 hover:from-purple-700 hover:to-pink-700"
        >
          {loading ? (
            <span className="flex items-center gap-4">
              <FaPaw className="animate-pulse" aria-hidden="true" />
              Saving Profile...
            </span>
          ) : (
            'Save Pet Profile'
          )}
        </Button>
      </motion.div>
    </motion.form>
  )
}



