import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // For admin routes, check if there's a valid session
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const sessionToken = request.cookies.get('shopify_session')?.value

    if (!sessionToken) {
      // Redirect to auth page if no session
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
