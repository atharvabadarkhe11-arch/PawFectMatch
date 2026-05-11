import connectDB from '@/lib/utils/db'
import Pet from '@/lib/models/Pet'
import Match from '@/lib/models/Match'  // ← Fixed
import { getSessionFromHeaders } from '@/lib/utils/session'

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

  const matches = await Match.find({
    $or: [{ pet1: myPet._id }, { pet2: myPet._id }],
    likedByPet1: true,
    likedByPet2: true,
  })

  const matchedPets = await Promise.all(
    matches.map(async (m) => {
      const matchedPetId = m.pet1.toString() === myPet._id.toString() ? m.pet2 : m.pet1
      const pet = await Pet.findById(matchedPetId)
      return { _id: m._id, matchedPet: pet }
    })
  )

  return Response.json({ data: matchedPets })
}