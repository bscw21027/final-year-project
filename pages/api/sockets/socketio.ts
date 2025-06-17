import { Server } from 'socket.io'
import type { NextApiRequest } from 'next'
import type { Server as NetServer } from 'http'
import type { Socket } from 'net'
import type { NextApiResponse } from 'next'

type NextApiResponseWithSocket = NextApiResponse & {
  socket: Socket & {
    server: NetServer & {
      io?: Server
    }
  }
}

export default function handler(req: NextApiRequest, res: NextApiResponseWithSocket) {
  if (!res.socket.server.io) {
    console.log('🔌 Socket.IO server starting...')

    const io = new Server(res.socket.server, {
      path: '/api/sockets/socketio',
    })

    io.on('connection', socket => {
      console.log('✅ A user connected:', socket.id)

      socket.on('join-room', (roomId: string) => {
        socket.join(roomId)
        console.log(`🚪 User ${socket.id} joined room ${roomId}`)
      })

      socket.on('send-message', ({ msg, roomId }: { msg: string, roomId: string }) => {
        console.log('📨 Message received:', msg, 'for room:', roomId)
        // Broadcast to all clients in the room
        io.to(roomId).emit('new-message', msg)
      })

      socket.on('disconnect', () => {
        console.log('❌ A user disconnected:', socket.id)
      })
    })

    res.socket.server.io = io
  } else {
    console.log('⚠️ Socket.IO server already running')
  }

  res.end()
}
