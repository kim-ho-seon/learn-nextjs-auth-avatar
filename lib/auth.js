import {cookies} from "next/headers";

const ACCESS_TOKEN_KEY = "at";
const REFRESH_TOKEN_KEY = "rt";

const COOKIE_OPTION = {
  secure: process.env.NODE_ENV === "production",
  httpOnly: true,
};

const ACCESS_TOKEN_COOKIE_OPTION = {
  ...COOKIE_OPTION,
  maxAge: 60 * 60, // 60분
};

const REFRESH_TOKEN_COOKIE_OPTION = {
  ...COOKIE_OPTION,
  maxAge: 60 * 60 * 24 * 7, // 1주
};

export async function setAuthTokens({accessToken, refreshToken}) {
  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN_KEY, accessToken, ACCESS_TOKEN_COOKIE_OPTION);
  cookieStore.set(REFRESH_TOKEN_KEY, refreshToken, REFRESH_TOKEN_COOKIE_OPTION);
}

export async function getAuthTokens() {
  const cookieStore = await cookies();
  return {
    accessToken: cookieStore.get(ACCESS_TOKEN_KEY)?.value,
    refreshToken: cookieStore.get(REFRESH_TOKEN_KEY)?.value,
  };
}

export async function clearAuthTokens() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_KEY);
  cookieStore.delete(REFRESH_TOKEN_KEY);
}
