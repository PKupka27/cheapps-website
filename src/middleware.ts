import { NextRequest, NextResponse } from "next/server";

const locales = ["cs", "en"];
const defaultLocale = "cs";

function detectLocale(request: NextRequest, langParam: string | null): string {
  if (langParam && locales.includes(langParam)) return langParam;

  const cookieLocale = request.cookies.get("locale")?.value;
  if (cookieLocale && locales.includes(cookieLocale)) return cookieLocale;

  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const preferred = acceptLanguage.split(",")[0].split("-")[0].trim();
  if (locales.includes(preferred)) return preferred;

  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Skip internal paths and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const langParam = searchParams.get("lang");
  const locale = detectLocale(request, langParam);
  const cookieLocale = request.cookies.get("locale")?.value;

  const response = NextResponse.next();

  // Persist detected locale in cookie
  if (locale !== cookieLocale) {
    response.cookies.set("locale", locale, {
      path: "/",
      maxAge: 31536000,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};