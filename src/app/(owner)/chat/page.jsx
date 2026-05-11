'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaArrowLeft, FaCommentDots, FaPaperPlane, FaPaw, FaSearch, FaShieldAlt, FaUserFriends } from 'react-icons/fa'
import { matchService } from '@/lib/services/matchService'
import { useAuth } from '@/context/AuthProvider'
import { useToast } from '@/context/ToastProvider'
import useSocket from '@/lib/hooks/useSocket'

export default function ChatPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [matches, setMatches] = useState([])
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const selectedPet = selectedMatch?.matchedPet

  const { sendMessage, isConnected } = useSocket(
    user?.id,
    selectedMatch?._id,
    (msg) => setMessages(prev => [...prev, msg]),
    (msgs) => setMessages(msgs)
  )

  useEffect(() => {
    async function loadMatches() {
      try {
        const res = await matchService.getMatches()
        setMatches(res.data || [])
      } catch (err) {
        console.error(err)
        showToast({
          type: 'error',
          title: 'Could not load chats',
          message: 'Please refresh and try again.',
        })
      } finally {
        setLoading(false)
      }
    }
    loadMatches()
  }, [showToast])

  const openChat = (match) => {
    setSelectedMatch(match)
    setMessages([])
  }

  const handleSend = () => {
    const text = newMessage.trim()
    if (!text || !selectedMatch || !user?.id) return

    const sent = sendMessage(text)
    if (sent) {
      setMessages(prev => [...prev, {
        matchId: selectedMatch._id,
        senderPetId: user.id,
        text,
        createdAt: new Date().toISOString(),
      }])
      setNewMessage('')
    } else {
      showToast({
        type: 'info',
        title: 'Still connecting',
        message: 'Please wait a moment and try sending again.',
      })
    }
  }

  const groupedMessages = useMemo(() => messages.map((msg, index) => ({
    ...msg,
    key: msg._id || `${msg.createdAt}-${index}`,
    mine: msg.senderPetId === user?.id,
  })), [messages, user?.id])

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-pink-50 to-purple-50 p-4 md:p-6">
        <div className="mx-auto grid h-[calc(100vh-8rem)] max-w-7xl gap-4 lg:grid-cols-[22rem_1fr]">
          <div className="rounded-2xl bg-white/90 p-4 shadow-xl">
            {[0, 1, 2, 3].map(item => <div key={item} className="mb-4 h-16 animate-pulse rounded-xl bg-purple-100" />)}
          </div>
          <div className="rounded-2xl bg-white/80 p-6 shadow-xl">
            <div className="h-full animate-pulse rounded-xl bg-purple-100" />
          </div>
        </div>
      </div>
    )
  }

  if (matches.length === 0) {
    return (
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50 px-4">
        <div className="max-w-lg rounded-2xl border border-purple-100 bg-white/95 p-10 text-center shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <FaUserFriends size={24} aria-hidden="true" />
          </div>
          <h1 className="mt-6 text-3xl font-extrabold text-purple-950">No chats yet</h1>
          <p className="mt-3 text-gray-600">Match with a pet first, then your conversations will appear here.</p>
          <Link href="/discover" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-bold text-white shadow-lg transition hover:from-purple-700 hover:to-pink-700">
            <FaSearch aria-hidden="true" />
            Open Discover
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-pink-50 to-purple-50 p-3 md:p-6">
      <div className="mx-auto grid h-[calc(100vh-7rem)] max-w-7xl overflow-hidden rounded-3xl border border-white/70 bg-white/75 shadow-2xl backdrop-blur lg:grid-cols-[22rem_1fr]">
        <aside className={`${selectedMatch ? 'hidden lg:flex' : 'flex'} flex-col border-r border-purple-100 bg-white/90`}>
          <div className="border-b border-purple-100 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
                <FaCommentDots aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-purple-950">Messages</h1>
                <p className="text-sm text-gray-500">{matches.length} friend{matches.length === 1 ? '' : 's'} ready to chat</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {matches.map(match => {
              const pet = match.matchedPet
              const isActive = selectedMatch?._id === match._id
              return (
                <button
                  key={match._id}
                  type="button"
                  onClick={() => openChat(match)}
                  className={`mb-2 flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                    isActive ? 'bg-purple-100 shadow-sm' : 'hover:bg-purple-50'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Image
                      src={pet.photos?.[0] || '/pets/default-pet.png'}
                      alt={pet.name}
                      width={58}
                      height={58}
                      className="h-[58px] w-[58px] rounded-2xl object-cover ring-2 ring-purple-100"
                    />
                    <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-bold text-gray-900">{pet.name}</p>
                    <p className="truncate text-sm text-gray-500">{pet.breed}  Online</p>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        <section className={`${selectedMatch ? 'flex' : 'hidden lg:flex'} min-w-0 flex-col bg-white/60`}>
          {selectedMatch && selectedPet ? (
            <>
              <header className="flex items-center justify-between border-b border-purple-100 bg-white/95 p-4 md:p-5">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedMatch(null)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-700 lg:hidden"
                    aria-label="Back to chats"
                  >
                    <FaArrowLeft aria-hidden="true" />
                  </button>
                  <Image
                    src={selectedPet.photos?.[0] || '/pets/default-pet.png'}
                    alt={selectedPet.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-2xl object-cover ring-2 ring-purple-100"
                  />
                  <div className="min-w-0">
                    <h2 className="truncate text-xl font-extrabold text-purple-950 md:text-2xl">{selectedPet.name}</h2>
                    <p className="truncate text-sm text-gray-500">{selectedPet.breed}  {selectedPet.gender}</p>
                  </div>
                </div>
                <div className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold ${isConnected ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                  <span className={`h-2.5 w-2.5 rounded-full ${isConnected ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  {isConnected ? 'Online' : 'Connecting'}
                </div>
              </header>

              <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
                {groupedMessages.length === 0 ? (
                  <div className="flex h-full items-center justify-center">
                    <div className="max-w-md rounded-2xl border border-dashed border-purple-200 bg-white/80 p-8 text-center">
                      <FaPaw className="mx-auto text-3xl text-purple-500" aria-hidden="true" />
                      <h3 className="mt-4 text-2xl font-extrabold text-purple-950">Start the conversation</h3>
                      <p className="mt-2 text-gray-600">Say hello and plan a friendly playdate.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {groupedMessages.map(msg => (
                      <div key={msg.key} className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[78%] rounded-3xl px-5 py-3 shadow-sm ${
                          msg.mine
                            ? 'rounded-br-md bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                            : 'rounded-bl-md border border-purple-100 bg-white text-gray-800'
                        }`}
                        >
                          <p className="break-words text-base leading-6">{msg.text}</p>
                          <p className={`mt-2 text-right text-xs ${msg.mine ? 'text-white/75' : 'text-gray-400'}`}>
                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <footer className="border-t border-purple-100 bg-white/95 p-4 md:p-5">
                <div className="mx-auto flex max-w-4xl items-center gap-3 rounded-full border border-purple-100 bg-purple-50/70 p-2 shadow-inner">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSend()
                    }}
                    placeholder="Type a message..."
                    className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-gray-900 outline-none placeholder:text-gray-400"
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={!isConnected || !newMessage.trim()}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transition hover:from-purple-700 hover:to-pink-700 disabled:cursor-not-allowed disabled:from-gray-300 disabled:to-gray-400"
                    aria-label="Send message"
                  >
                    <FaPaperPlane aria-hidden="true" />
                  </button>
                </div>
              </footer>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center p-8">
              <div className="max-w-md text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                  <FaShieldAlt size={24} aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-3xl font-extrabold text-purple-950">Choose a chat</h2>
                <p className="mt-3 text-gray-600">Select a pet friend from the left to view messages and plan your next playdate.</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

