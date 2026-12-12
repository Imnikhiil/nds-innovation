import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Sirf /admin/* pe chalta hai:
//  1) Supabase login session (cookie) refresh rakhta hai
//  2) Defense-in-depth: owner ke alawa koi bhi /admin page tak pahunche hi nahi (login page chhodke)
//     (har admin page/action requireOwner() bhi alag se check karta hai)
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, {
            ...options,
            httpOnly: true, // JS (XSS) session cookie padh na sake
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          }),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const onLoginPage = request.nextUrl.pathname.startsWith("/admin/login");
  if (adminEmail && !onLoginPage && user?.email?.toLowerCase() !== adminEmail) {
    const redirect = NextResponse.redirect(new URL("/admin/login", request.url));
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  }

  return response;
}

export const config = { matcher: ["/admin/:path*"] };