'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import { FaCommentDots, FaHeart, FaPaw, FaSearch, FaSignOutAlt, FaUserFriends } from 'react-icons/fa'
import { useAuth } from '@/context/AuthProvider'

export default function Navbar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const matchCount = 5
  const unreadMessages = 2

  const navItems = [
    { href: '/discover', icon: FaSearch, label: 'Discover' },
    { href: '/dashboard', icon: FaHeart, label: 'Swipe' },
    { href: '/matches', icon: FaUserFriends, label: 'Matches', badge: matchCount },
    { href: '/chat', icon: FaCommentDots, label: 'Chat', badge: unreadMessages },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/dashboard" className="group flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-sm transition group-hover:bg-purple-600">
                <FaPaw size={20} aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <p className="text-lg font-extrabold leading-none text-purple-950">PawfectMatch</p>
                <p className="mt-1 text-xs font-semibold text-gray-500">Pet playmate finder</p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1 rounded-lg bg-gray-100 p-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname.startsWith(item.href) || (item.href === '/discover' && pathname.startsWith('/search'))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative flex min-h-11 items-center gap-2 rounded-md px-4 text-sm font-bold transition ${
                      isActive ? 'bg-white text-purple-950 shadow-sm' : 'text-gray-600 hover:bg-white/70 hover:text-purple-950'
                    }`}
                  >
                    <Icon aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className="ml-1 rounded-full bg-purple-600 px-2 py-0.5 text-xs text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <button
                    onClick={() => router.push('/profile')}
                    className="relative rounded-full focus:outline-none focus:ring-4 focus:ring-purple-100"
                    aria-label="Go to profile"
                  >
                    <Image
                      src="/pets/default-pet.png"
                      alt={user.name || 'My Pet'}
                      width={46}
                      height={46}
                      className="rounded-full border border-gray-200 object-cover"
                    />
                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
                  </button>
                  <button
                    onClick={logout}
                    className="hidden items-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm font-bold text-gray-600 transition hover:border-red-200 hover:text-red-600 sm:flex"
                    aria-label="Logout"
                  >
                    <FaSignOutAlt aria-hidden="true" />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-bold text-white transition hover:from-purple-700 hover:to-pink-700"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-4 px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname.startsWith(item.href) || (item.href === '/discover' && pathname.startsWith('/search'))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-xs font-bold transition ${
                  isActive ? 'bg-purple-50 text-purple-700' : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="absolute right-4 top-1 rounded-full bg-purple-600 px-1.5 py-0.5 text-[10px] text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}

