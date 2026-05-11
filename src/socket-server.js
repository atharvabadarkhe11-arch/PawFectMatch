import { Server } from 'socket.io'
import http from 'http'

const server = http.createServer()

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
})

const messages = new Map() // matchId → messages

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  socket.on('joinMatch', ({ matchId, userId }) => {
    socket.join(matchId)
    console.log(`User ${userId} joined match ${matchId}`)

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
  })

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

const PORT = 4000
server.listen(PORT, () => {
  console.log(`Socket.io server running on http://localhost:${PORT}`)
})