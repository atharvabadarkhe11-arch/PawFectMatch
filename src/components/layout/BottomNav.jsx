'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const pathname = usePathname()

  const links = [
    { href: '/dashboard', label: 'Home', icon: '🏠' },
    { href: '/dashboard', label: 'Search', icon: '🔍' }, // same page, different tab
    { href: '/matches', label: 'Matches', icon: '💌' },
    { href: '/profile', label: 'Profile', icon: '🐾' },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2">
      <div className="flex justify-around">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex flex-col items-center py-2 px-4 ${
              pathname === link.href ? 'text-purple-600' : 'text-gray-500'
            }`}
          >
            <span className="text-2xl">{link.icon}</span>
            <span className="text-xs mt-1">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}