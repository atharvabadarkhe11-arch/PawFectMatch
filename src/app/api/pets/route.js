import connectDB from '@/lib/utils/db'
import Pet from '@/lib/models/Pet'
import { getSessionFromHeaders } from '@/lib/utils/session'  // ← Correct shared import

export async function POST(request) {
  await connectDB()

  const session = getSessionFromHeaders(request)
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const data = await request.json()

  // Upsert pet (create or update)
  const pet = await Pet.findOneAndUpdate(
    { owner: session.user.id },
    { ...data, owner: session.user.id },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  return Response.json({ success: true, pet })
}