"use client";

import { useActionState } from "react";
import { login } from "./actions";
import styles from "./admin.module.css";

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className={styles.login}>
      <h1>밀접 관리자</h1>
      <label htmlFor="username">아이디</label>
      <input id="username" name="username" autoComplete="username" autoCapitalize="none" required />
      <label htmlFor="password">비밀번호</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required />
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button type="submit" className="btn btn-green" disabled={pending}>{pending ? "확인 중…" : "로그인"}</button>
    </form>
  );
}
