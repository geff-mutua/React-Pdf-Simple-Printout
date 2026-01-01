import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Redirect locale paths (e.g., /en, /fr, /es) to root
  if (pathname.match(/^\/[a-z]{2}(\/|$)/)) {
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/:locale(en|fr|es|de|it|pt|ja|zh|ko|ar|ru)/:path*',
};
