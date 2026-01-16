import { NextRequest, NextResponse } from 'next/server';
import { authRoutes, DEFAULT_AUTH_REDIRECT, protectedRoutes } from './utils/constants';
import { auth } from './auth';

export async function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const session = await auth.getSession();
  const isLoggedIn = !!session?.user;

  const isAuthRoute = authRoutes.includes(pathname);
  const isProtectedRoute = protectedRoutes.includes(pathname);

  // 1. Jika user sudah login dan mencoba akses login/register
  if (isAuthRoute) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL('/', req.nextUrl));
    }
    return NextResponse.next();
  }

  // 2. Jika user BELUM login dan mencoba akses halaman terproteksi
  if (isProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL(DEFAULT_AUTH_REDIRECT, req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
