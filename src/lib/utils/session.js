// Parse session from request headers (used in API routes)
export function getSessionFromHeaders(request) {
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) return null

  const cookies = Object.fromEntries(
    cookieHeader.split(';').map(c => c.trim().split('=').map(decodeURIComponent))
  )

  const sessionCookie = cookies.session
  if (!sessionCookie) return null

  try {
    const decoded = Buffer.from(sessionCookie, 'base64').toString('utf-8')
    const session = JSON.parse(decoded)
    return session.expires > Date.now() ? session : null
  } catch (error) {
    console.error('Session parse error:', error)
    return null
  }
}