import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next') || '/app';

  if (code) {
    const cookieStore = await cookies();
    let response = NextResponse.redirect(new URL(next, request.url));

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
              response.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error && data.session) {
      // Successfully exchanged code for session
      // Cookies are set via setAll callback above
      return response;
    }
    
    // If there's an error, redirect to login with error message
    const loginUrl = new URL('/login', request.url);
    if (error) {
      loginUrl.searchParams.set('error', 'Failed to verify email. Please try again.');
    }
    return NextResponse.redirect(loginUrl);
  }

  // If there's no code, redirect to login
  return NextResponse.redirect(new URL('/login', request.url));
}

