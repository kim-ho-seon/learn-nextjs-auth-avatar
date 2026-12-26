"use server";

import {post} from "@/lib/fetch";
import {redirect} from "next/navigation";

export async function login(prevState, formData) {
  const {email, password} = Object.fromEntries(formData.entries());
  // 로그인 처리
  const {accessToken, refreshToken} = await post("/auth/login", {
    email,
    password,
  });
  const cookieStore = await cookies();
  cookieStore.set("at", accessToken);
  cookieStore.set("rt", refreshToken);
  redirect("/me");
}

export async function register(prevState, formData) {
  const {name, email, password, passwordRepeat} = Object.fromEntries(formData.entries());

  // 회원가입 처리
  await post("/users", {name, email, password});
  redirect("/login");
}
