'use client'

import { FaHeart, FaSearch, FaUserFriends } from 'react-icons/fa'

export default function DashboardTabs({ activeTab, setActiveTab, matchesCount }) {
  const tabs = [
    { key: 'swipe', label: 'Swipe', icon: FaHeart },
    { key: 'search', label: 'Discover', icon: FaSearch },
    { key: 'matches', label: 'Friends', icon: FaUserFriends, badge: matchesCount },
  ]

  return (
    <div className="sticky top-20 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-gray-100 p-1">
          {tabs.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-bold transition ${
                  isActive
                    ? 'bg-white text-purple-950 shadow-sm'
                    : 'text-gray-600 hover:bg-white/70 hover:text-gray-900'
                }`}
              >
                <Icon aria-hidden="true" />
                <span>{tab.label}</span>
                {typeof tab.badge === 'number' && (
                  <span className={`rounded-full px-2 py-0.5 text-xs ${isActive ? 'bg-purple-100 text-purple-700' : 'bg-white text-gray-600'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

