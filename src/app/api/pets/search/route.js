import connectDB from '@/lib/utils/db'
import Pet from '@/lib/models/Pet'
import { getSessionFromHeaders } from '@/lib/utils/session'

export async function GET(request) {
  await connectDB()

  const session = getSessionFromHeaders(request)
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') || ''
  const type = searchParams.get('type') || 'All'
  const gender = searchParams.get('gender') || 'All'
  const minAge = searchParams.get('minAge') || ''
  const maxAge = searchParams.get('maxAge') || ''
  const temperament = searchParams.get('temperament') || ''

  const filter = { owner: { $ne: session.user.id } } // Exclude own pet

  if (query) {
    filter.$or = [
      { name: { $regex: query, $options: 'i' } },
      { breed: { $regex: query, $options: 'i' } },
      { bio: { $regex: query, $options: 'i' } },
    ]
  }
  if (type !== 'All') filter.type = type
  if (gender !== 'All') filter.gender = gender
  if (minAge) filter.age = { ...filter.age, $gte: Number(minAge) }
  if (maxAge) filter.age = { ...filter.age, $lte: Number(maxAge) }
  if (temperament) filter.temperament = { $in: [temperament] }

  const pets = await Pet.find(filter).limit(50)

  return Response.json({ data: pets })
}