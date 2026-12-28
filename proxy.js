import {NextResponse} from "next/server";
import {
  ACCESS_TOKEN_COOKIE_OPTIONS,
  ACCESS_TOKEN_KEY,
  isTokenExpired,
  isTokenWillExpire,
  REFRESH_TOKEN_COOKIE_OPTIONS,
  REFRESH_TOKEN_KEY,
  refreshTokens,
} from "./lib/auth";

const publicRoutes = ["/login", "/register", "/"];

export async function proxy(req) {
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  const isProtectRoute = path.startsWith("/me");

  let accessToken = req.cookies.get(ACCESS_TOKEN_KEY)?.value;
  // 리프레시 토큰이 존재하고 액세스 토큰이 존재하지 않거나 1분 내로 만료되면 shouldRefresh를 true로 설정하세요
  const refreshToken = req.cookies.get(REFRESH_TOKEN_KEY)?.value;
  const shouldRefresh = !!refreshToken && (!accessToken || isTokenWillExpire(accessToken));

  let newTokens = null;
  if (shouldRefresh) {
    // 리프레시 토큰을 사용해 새로운 인증 토큰을 발급받으세요
    newTokens = await refreshTokens(refreshToken);
    // accessToken에 새로운 액세스 토큰 값을 할당하세요
    if (newTokens) {
      accessToken = newTokens.accessToken;
    }
  }

  const isAuthenticated = accessToken && !isTokenExpired(accessToken);

  let res;
  if (isPublicRoute && isAuthenticated) {
    res = NextResponse.redirect(new URL("/me", req.nextUrl));
  } else if (isProtectRoute && !isAuthenticated) {
    res = NextResponse.redirect(new URL("/login", req.nextUrl));
  } else {
    res = NextResponse.next();
  }

  if (newTokens) {
    // newTokens.accessToken을 쿠키에 저장하세요
    res.cookies.set(ACCESS_TOKEN_KEY, newTokens.accessToken, ACCESS_TOKEN_COOKIE_OPTIONS);
    // newTokens.refreshToken을 쿠키에 저장하세요
    res.cookies.set(REFRESH_TOKEN_KEY, newTokens.refreshToken, REFRESH_TOKEN_COOKIE_OPTIONS);
  }
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
