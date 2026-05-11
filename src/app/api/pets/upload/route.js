import { mkdir, writeFile } from 'fs/promises'
import path from 'path'
import { getSessionFromHeaders } from '@/lib/utils/session'

export const runtime = 'nodejs'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
])

export async function POST(request) {
  const session = getSessionFromHeaders(request)
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get('photo')

  if (!file || typeof file === 'string') {
    return Response.json({ error: 'No image file provided' }, { status: 400 })
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return Response.json({ error: 'Only JPG, PNG, and WEBP images are allowed' }, { status: 400 })
  }

  if (file.size > MAX_FILE_SIZE) {
    return Response.json({ error: 'Image must be 5MB or smaller' }, { status: 400 })
  }

  const extension = ALLOWED_TYPES.get(file.type)
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'pets')
  const safeUserId = String(session.user.id).replace(/[^a-zA-Z0-9_-]/g, '')
  const fileName = `${safeUserId}-${Date.now()}.${extension}`
  const filePath = path.join(uploadDir, fileName)

  await mkdir(uploadDir, { recursive: true })
  await writeFile(filePath, buffer)

  return Response.json({ url: `/uploads/pets/${fileName}` })
}
