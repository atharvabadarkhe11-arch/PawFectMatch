import connectDB from '@/lib/utils/db'
import Pet from '@/lib/models/Pet'
import { getSessionFromHeaders } from '@/lib/utils/session'  // Import from shared file

export async function GET(request) {
  await connectDB()

  const session = getSessionFromHeaders(request)
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const pet = await Pet.findOne({ owner: session.user.id })

  return Response.json({ pet: pet || null })
}