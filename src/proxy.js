import { NextResponse } from 'next/server'

const protectedOwnerRoutes = ['/dashboard', '/discover', '/search', '/profile', '/matches', '/chat']
const protectedAdminRoutes = ['/admin']

export async function proxy(request) {
  const pathname = request.nextUrl.pathname

  const sessionCookie = request.cookies.get('session')?.value

  if (!sessionCookie) {
    if (
      protectedOwnerRoutes.some(route => pathname.startsWith(route)) ||
      protectedAdminRoutes.some(route => pathname.startsWith(route))
    ) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    return NextResponse.next()
  }

  // Validate session (simple decode + check, actual validation in API)
  try {
    const session = JSON.parse(Buffer.from(sessionCookie, 'base64').toString())
    const now = Date.now()

    if (session.expires < now) {
      const response = NextResponse.redirect(new URL('/login', request.url))
      response.cookies.delete('session')
      return response
    }

    // Role-based protection
    if (protectedAdminRoutes.some(route => pathname.startsWith(route))) {
      if (session.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
    }

    // Attach user to request for server components if needed
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-user', JSON.stringify(session.user))

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  } catch {
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('session')
    return response
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/discover/:path*', '/search/:path*', '/profile/:path*', '/matches/:path*', '/chat/:path*', '/admin/:path*'],
}


