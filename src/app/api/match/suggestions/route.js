import connectDB from '@/lib/utils/db'
import Pet from '@/lib/models/Pet'
import Match from '@/lib/models/Match'
import { getSessionFromHeaders } from '@/lib/utils/session'  // ← Correct shared import

export async function GET(request) {
  await connectDB()

  const session = getSessionFromHeaders(request)
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const myPet = await Pet.findOne({ owner: session.user.id })
  if (!myPet) {
    return Response.json({ data: [] })
  }

  // Find existing match records to exclude
  const existingMatches = await Match.find({
    $or: [{ pet1: myPet._id }, { pet2: myPet._id }],
  }).select('pet1 pet2')

  const excludedIds = new Set([myPet._id.toString()])
  existingMatches.forEach(m => {
    if (m.pet1.toString() !== myPet._id.toString()) excludedIds.add(m.pet1.toString())
    if (m.pet2.toString() !== myPet._id.toString()) excludedIds.add(m.pet2.toString())
  })

  // Get suggestions (limit to 20 for performance)
  const suggestions = await Pet.find({
    _id: { $nin: Array.from(excludedIds) },
  }).limit(20)

  return Response.json({ data: suggestions })
}