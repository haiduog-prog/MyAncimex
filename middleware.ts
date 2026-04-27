import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Refresh session (quan trọng – phải gọi trước khi kiểm tra user)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Bảo vệ route /admin: chỉ cho phép user có role === 'admin'
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Cho phép truy cập tự do ở môi trường development
    if (process.env.NODE_ENV === 'development') {
      return supabaseResponse
    }

    // Chưa đăng nhập → redirect về trang chủ
    if (!user) {
      const redirectUrl = request.nextUrl.clone()
      redirectUrl.pathname = '/'
      redirectUrl.searchParams.set('error', 'unauthorized')
      return NextResponse.redirect(redirectUrl)
    }

    // Kiểm tra role admin trong user_metadata hoặc app_metadata
    const role =
      user.app_metadata?.role ||
      user.user_metadata?.role

    if (role !== 'admin') {
      const redirectUrl = request.nextUrl.clone()
      redirectUrl.pathname = '/'
      redirectUrl.searchParams.set('error', 'forbidden')
      return NextResponse.redirect(redirectUrl)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    // Bảo vệ tất cả các route /admin và sub-routes
    '/admin/:path*',
  ],
}
