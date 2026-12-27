"use server";

import {setAuthTokens} from "@/lib/auth";
import {post} from "@/lib/fetch";
import {redirect} from "next/navigation";

export async function login(prevState, formData) {
  const values = Object.fromEntries(formData.entries());
  const {email, password} = values;

  try {
    const {accessToken, refreshToken} = await post("/auth/login", {
      email,
      password,
    });
    await setAuthTokens({accessToken, refreshToken});
  } catch (error) {
    if (error.status === 401) {
      return {
        values,
        error: "이메일 또는 비밀번호가 일치하지 않습니다.",
      };
    }

    return {
      values,
      error: "로그인 중 오류가 발생했습니다. 다시 시도해주세요.",
    };
  }
  redirect("/me");
}

function isPasswordValid(password) {
  if (!password || password.length < 8) return false;
  if (!/[^a-zA-Z0-9]/.test(password)) return false;
  return true;
}

export async function register(prevState, formData) {
  const values = Object.fromEntries(formData.entries());
  const {name, email, password, passwordRepeat} = values;
  if (!isPasswordValid(password)) {
    return {
      values,
      errors: {
        password: "특수문자를 포함하고 8자 이상 입력해 주세요.",
      },
    };
  }

  if (password !== passwordRepeat) {
    return {
      values,
      errors: {
        passwordRepeat: "비밀번호가 일치하지 않습니다.",
      },
    };
  }

  try {
    await post("/users", {name, email, password});
  } catch (err) {
    if (err.status === 409) {
      return {
        values,
        errors: {
          email: "이미 사용 중인 이메일입니다.",
        },
      };
    }

    return {
      values,
      errors: {
        default: "회원가입 중 오류가 발생했습니다. 다시 시도해주세요",
      },
    };
  }

  redirect("/login");
}
