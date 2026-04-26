import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['pt', 'en']
const defaultLocale = 'en'

export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return

  // Redirect if there is no locale
  const acceptLanguage = request.headers.get('accept-language')?.toLowerCase() || '';
  const preferredLocale = acceptLanguage.includes('pt') ? 'pt' : defaultLocale;

  request.nextUrl.pathname = `/${preferredLocale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next|api|favicon.ico|avatar.jpg|carlos_andre_cv.pdf|cv_carlos_andre.pdf|.*\\..*).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
}
