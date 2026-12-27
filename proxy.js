import {NextResponse} from "next/server";
import {ACCESS_TOKEN_KEY, isTokenExpired} from "./lib/auth";

const publicRoutes = ["/login", "/register", "/"];

export async function proxy(req) {
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  const isProtectRoute = path.startsWith("/me");

  let accessToken = req.cookies.get(ACCESS_TOKEN_KEY)?.value;
  const isAuthenticated = accessToken && !isTokenExpired(accessToken);

  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/me", req.nextUrl));
  } else if (isProtectRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
