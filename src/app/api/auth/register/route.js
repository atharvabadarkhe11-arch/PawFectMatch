import connectDB from '@/lib/utils/db'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  await connectDB()

  const body = await request.json()
  console.log('REGISTER BODY:', body)

  const { name, email, password } = body

  if (!name || !email || !password) {
    return Response.json(
      { success: false, message: 'All fields are required' },
      { status: 400 }
    )
  }

  const normalizedEmail = email.toLowerCase().trim()

  const existingUser = await User.findOne({ email: normalizedEmail })
  if (existingUser) {
    return Response.json(
      { success: false, message: 'Email already in use' },
      { status: 400 }
    )
  }

  const hashedPassword = await bcrypt.hash(password, 12)

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: 'owner',
  })

  console.log('USER CREATED:', user)

  const sessionData = {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
  }

  const sessionString = Buffer.from(JSON.stringify(sessionData)).toString('base64')

  const headers = new Headers()
  headers.append(
    'Set-Cookie',
    `session=${sessionString}; HttpOnly; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Strict${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`
  )

  return new Response(
    JSON.stringify({
      success: true,
      message: 'Registered successfully!',
      user: sessionData.user,
    }),
    {
      status: 200,
      headers,
    }
  )
}