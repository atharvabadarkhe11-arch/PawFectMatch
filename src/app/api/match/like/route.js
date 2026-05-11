import connectDB from '@/lib/utils/db'
import Pet from '@/lib/models/Pet'
import Match from '@/lib/models/Match'
import { getSessionFromHeaders } from '@/lib/utils/session'  // ← Fixed import

export async function POST(request) {
  await connectDB()

  const session = getSessionFromHeaders(request)
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { likedPetId } = await request.json()

  const myPet = await Pet.findOne({ owner: session.user.id })
  if (!myPet) {
    return Response.json({ error: 'Your pet profile required' }, { status: 400 })
  }

  let match = await Match.findOne({
    $or: [
      { pet1: myPet._id, pet2: likedPetId },
      { pet1: likedPetId, pet2: myPet._id },
    ],
  })

  if (!match) {
    match = await Match.create({ pet1: myPet._id, pet2: likedPetId })
  }

  // Mark like from my side
  if (match.pet1.toString() === myPet._id.toString()) {
    match.likedByPet1 = true
  } else {
    match.likedByPet2 = true
  }

  await match.save()

  const isMutual = match.likedByPet1 && match.likedByPet2

  return Response.json({ success: true, mutual: isMutual })
}