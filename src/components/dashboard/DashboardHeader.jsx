'use client'

import { useRouter } from 'next/navigation'
import { FaHeart, FaPaw, FaRegEdit, FaShieldAlt } from 'react-icons/fa'
import Button from '@/components/common/Button'

export default function DashboardHeader({ myPet }) {
  const router = useRouter()

  return (
    <section className="border-b border-purple-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-10">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
              <FaPaw aria-hidden="true" />
              Pet matching dashboard
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-normal text-purple-950">
              Find a playmate for {myPet?.name || 'your pet'}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-600">
              Review suggested matches, discover nearby pets, and keep conversations moving from one calm workspace.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4 shadow-sm md:min-w-80">
            <div className="rounded-md bg-white p-4 shadow-sm">
              <FaHeart className="mb-3 text-purple-500" aria-hidden="true" />
              <p className="text-sm text-gray-500">Active pet</p>
              <p className="mt-1 text-lg font-bold text-gray-900">{myPet?.name || 'Profile'}</p>
            </div>
            <div className="rounded-md bg-white p-4 shadow-sm">
              <FaShieldAlt className="mb-3 text-emerald-600" aria-hidden="true" />
              <p className="text-sm text-gray-500">Status</p>
              <p className="mt-1 text-lg font-bold text-gray-900">Ready</p>
            </div>
            <Button
              onClick={() => router.push('/profile')}
              className="col-span-2 flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-3 text-white hover:from-purple-700 hover:to-pink-700"
            >
              <FaRegEdit aria-hidden="true" />
              Edit Pet Profile
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

