"use client";

import {useActionState} from "react";
import Label from "@/components/Label";
import Input from "@/components/Input";
import Button from "@/components/Button";
import {login} from "@/app/(public)/(auth)/actions";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {
    values: {},
    error: null,
  });

  return (
    <form action={action}>
      <Label className={styles.label} htmlFor="email">
        이메일
      </Label>
      <Input id="email" className={styles.input} name="email" type="email" placeholder="이메일" required defaultValue={state.values?.email || ""} />
      <Label className={styles.label} htmlFor="password">
        비밀번호
      </Label>
      <Input
        id="password"
        className={styles.input}
        name="password"
        type="password"
        placeholder="비밀번호"
        required
        defaultValue={state.values?.password || ""}
      />
      {state.error && <p className={styles.error}>{state.error}</p>}
      <Button className={styles.button} disabled={pending}>
        {pending ? "로그인 중..." : "로그인"}
      </Button>
    </form>
  );
}
