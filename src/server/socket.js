import { Server } from 'socket.io'

let io

export function initSocket(server) {
  if (io) return io

  io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"],
      credentials: true
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  })

  const messages = new Map()

  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id)

    socket.on('joinMatch', ({ matchId, userId }) => {
      socket.join(matchId)
      console.log(`User ${userId} (socket ${socket.id}) joined match ${matchId}`)

      const matchMessages = messages.get(matchId) || []
      socket.emit('loadMessages', matchMessages)
    })

    socket.on('sendMessage', ({ matchId, senderPetId, text }) => {
      if (!text.trim()) return

      const message = {
        matchId,
        senderPetId,
        text: text.trim(),
        createdAt: new Date().toISOString(),
      }

      if (!messages.has(matchId)) messages.set(matchId, [])
      messages.get(matchId).push(message)

      io.to(matchId).emit('newMessage', message)
      console.log('Message sent to match', matchId, ':', text)
    })

    socket.on('disconnect', (reason) => {
      console.log('Client disconnected:', socket.id, reason)
    })
  })

  return io
}