import connectDB from '@/lib/utils/db'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  await connectDB()

  const { email, password } = await request.json()

  if (!email || !password) {
    return Response.json(
      { success: false, message: 'Email and password required' },
      { status: 400 }
    )
  }

  const normalizedEmail = email.toLowerCase().trim()

  const user = await User.findOne({ email: normalizedEmail })
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return Response.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    )
  }

  const sessionData = {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role || 'owner',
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
      message: 'Logged in successfully!',
      user: sessionData.user,
    }),
    {
      status: 200,
      headers,
    }
  )
}