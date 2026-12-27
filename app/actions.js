"use server";

import {clearAuthTokens} from "@/lib/auth";
import {redirect} from "next/navigation";

export async function logout() {
  // 로그아웃 처리
  await clearAuthTokens();
  redirect("/");
}
