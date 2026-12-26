'use server';

export async function login(prevState, formData) {
  const { email, password } = Object.fromEntries(formData.entries());

  // 로그인 처리
}

export async function register(prevState, formData) {
  const { name, email, password, passwordRepeat } = Object.fromEntries(
    formData.entries(),
  );

  // 회원가입 처리
}
