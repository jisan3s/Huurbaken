import { NextResponse, type NextRequest } from "next/server";

const locales = ["nl", "en"];

// Redirect any path without a language prefix (e.g. "/" or "/contact") to /nl or /en,
// based on the browser's Accept-Language header (Dutch is the default).
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const accept = req.headers.get("accept-language")?.toLowerCase() ?? "";
  const locale = accept.split(",")[0]?.startsWith("en") ? "en" : "nl";
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
