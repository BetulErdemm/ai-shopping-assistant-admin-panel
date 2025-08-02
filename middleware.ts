import { NextRequest, NextResponse } from "next/server";

const AUTH_PAGES = ["/giris-yap"]; // Kimlik doğrulama gerektiren sayfanın yolu.

export async function middleware(request: NextRequest) {
  const { url, nextUrl, cookies } = request;
  const isAuthPageRequested = AUTH_PAGES.some(
    (page) => page === nextUrl.pathname
  ); // İstenen sayfanın kimlik doğrulama gerektiren sayfa olup olmadığını kontrol eder.

  // Çerezi almak
  const tokenCookie = cookies.get("token");

  if (!tokenCookie && !isAuthPageRequested) {
    const authUrl = new URL("/giris-yap", url);
    return NextResponse.redirect(authUrl);
  } // Cookie yoksa ve sayfa kimlik doğrulama gerektiren bir sayfa değilse auth sayfasına yönlendir.
  if (!tokenCookie && isAuthPageRequested) {
    return NextResponse.next();
  }

  const token = tokenCookie!.value;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/verify-token`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.ok) {
      if (isAuthPageRequested) {
        const nextUrl = new URL("/", url);
        return NextResponse.redirect(nextUrl);
      } else {
        return NextResponse.next();
      }
    } else {
      const authURL = new URL("/giris-yap", url);
      const response = NextResponse.redirect(authURL);
      response.cookies.set("token", "", { path: "/", maxAge: -1 }); // Çerezi geçersiz hale getir
      return response;
    }
  } catch (error) {
    console.log("Fetch error:", error);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/giris-yap", "/dashboard/:path*"],
};
