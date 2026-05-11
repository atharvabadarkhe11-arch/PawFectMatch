'use client'

import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'

export default function useSocket(userId, matchId, onNewMessage, onLoadMessages) {
  const socketRef = useRef(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    if (!userId || !matchId) {
      return
    }

   const socket = io('http://localhost:4000', {  // ← New port
  withCredentials: true,
  transports: ['websocket', 'polling'],
})
    socketRef.current = socket

    socket.on('connect', () => {
      console.log('Connected to server:', socket.id)
      setIsConnected(true)
      socket.emit('joinMatch', { matchId, userId })
    })

    socket.on('loadMessages', (msgs) => {
      onLoadMessages(msgs || [])
    })

    socket.on('newMessage', (msg) => {
      onNewMessage(msg)
    })

    socket.on('connect_error', (err) => {
      console.error('Connection error:', err.message)
      setIsConnected(false)
    })

    socket.on('disconnect', (reason) => {
      console.log('Disconnected:', reason)
      setIsConnected(false)
    })

    return () => {
      socket.disconnect()
    }
  }, [userId, matchId, onLoadMessages, onNewMessage])

  const sendMessage = (text) => {
    if (!socketRef.current || !isConnected) {
      console.warn('Cannot send message: not connected')
      return false
    }

    socketRef.current.emit('sendMessage', {
      matchId,
      senderPetId: userId,
      text: text.trim(),
    })

    return true
  }

  return { sendMessage, isConnected: Boolean(userId && matchId && isConnected) }
}
