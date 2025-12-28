import {NextRequest} from 'next/server';
import {NextResponse} from 'next/server';

import {getSessionCookieName} from '@/utils/config.utils';

import {getSessionCookie} from './lib/server-only/auth/get-session-cookie';

export async function middleware(request: NextRequest) {
  const sessionCookieName = getSessionCookieName();
  const session = await getSessionCookie();
  const res = await fetch(`${request.nextUrl.origin}/api/login`, {
    method: 'GET',
    headers: {
      Cookie: `${sessionCookieName}=${session}`,
      credentials: 'include',
    },
  });
  if (res.status !== 200) {
    const redirectUrl = new URL('/login', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  if (['/', '/login'].includes(request.nextUrl.pathname)) {
    const redirectUrl = new URL('/ch/conversations', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - ingest (analytics)
     * - site.webmanifest
     */
    {
      source:
        '/((?!api|_next/static|_next/image|ingest|favicon|site.webmanifest|login|.well-known).*)',
      missing: [
        {type: 'header', key: 'next-router-prefetch'},
        {type: 'header', key: 'purpose', value: 'prefetch'},
      ],
    },
  ],
};
