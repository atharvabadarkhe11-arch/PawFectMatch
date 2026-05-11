import connectDB from '@/lib/utils/db'
import { getSessionFromHeaders } from '@/lib/utils/session'  // Import from shared file

export async function GET(request) {
  await connectDB()

  const session = getSessionFromHeaders(request)

  if (!session) {
    return Response.json({ success: false }, { status: 401 })
  }

  return Response.json({
    success: true,
    user: session.user,
  })
}