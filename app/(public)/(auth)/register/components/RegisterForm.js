"use client";

import {useActionState} from "react";
import Label from "@/components/Label";
import Input from "@/components/Input";
import Button from "@/components/Button";
import {register} from "@/app/(public)/(auth)/actions";
import styles from "./RegisterForm.module.css";

export default function RegisterForm() {
  const [state, action, pending] = useActionState(register, {
    values: {},
    errors: {},
  });

  return (
    <form action={action}>
      <Label className={styles.label} htmlFor="name">
        이름
      </Label>
      <Input id="name" className={styles.input} name="name" type="text" placeholder="김코드잇" required defaultValue={state.values.name || ""} />
      <Label className={styles.label} htmlFor="email">
        이메일
      </Label>
      <Input
        id="email"
        className={styles.input}
        name="email"
        type="email"
        placeholder="example@email.com"
        required
        defaultValue={state.values.email || ""}
      />
      {state.errors.email && <p className={styles.error}>{state.errors.email}</p>}
      <Label className={styles.label} htmlFor="password">
        비밀번호
      </Label>
      <Input
        id="password"
        className={styles.input}
        name="password"
        type="password"
        placeholder="특수문자 포함, 8자 이상"
        required
        defaultValue={state.values.password || ""}
      />
      {state.errors.password && <p className={styles.error}>{state.errors.password}</p>}
      <Label className={styles.label} htmlFor="passwordRepeat">
        비밀번호 확인
      </Label>
      <Input
        id="passwordRepeat"
        className={styles.input}
        name="passwordRepeat"
        type="password"
        placeholder="비밀번호 확인"
        required
        defaultValue={state.values.passwordRepeat || ""}
      />
      {state.errors.passwordRepeat && <p className={styles.error}>{state.errors.passwordRepeat}</p>}
      {state.errors.default && <p className={styles.error}>{state.errors.default}</p>}
      <Button type="submit" className={styles.button} disabled={pending}>
        {pending ? "제출 중..." : "회원가입"}
      </Button>
    </form>
  );
}
