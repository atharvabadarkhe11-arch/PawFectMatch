export async function POST() {
  const headers = new Headers()
  headers.append('Set-Cookie', 'session=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict')

  return new Response(
    JSON.stringify({ success: true, message: 'Logged out' }),
    { status: 200, headers }
  )
}