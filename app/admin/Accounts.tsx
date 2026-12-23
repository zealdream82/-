"use client";

import { useActionState } from "react";
import type { AdminAccount } from "@/lib/admin-users";
import { changePassword, createAccount, deleteAccount, type FormState } from "./actions";
import styles from "./admin.module.css";

function Message({ state }: { state: FormState }) {
  if (state.error) return <p className={styles.error} role="alert">{state.error}</p>;
  if (state.ok) return <p className={styles.ok} role="status">{state.ok}</p>;
  return null;
}

function NewPasswordFields({ id }: { id: string }) {
  return (
    <>
      <label htmlFor={`${id}-new`}>새 비밀번호 (8자 이상)</label>
      <input id={`${id}-new`} name="new_password" type="password" minLength={8} maxLength={100} autoComplete="new-password" required />
      <label htmlFor={`${id}-confirm`}>비밀번호 확인</label>
      <input id={`${id}-confirm`} name="confirm_password" type="password" minLength={8} maxLength={100} autoComplete="new-password" required />
    </>
  );
}

export default function Accounts({ accounts, myId }: { accounts: AdminAccount[]; myId: string }) {
  const [added, addAction, adding] = useActionState(createAccount, {});
  const [changed, changeAction, changing] = useActionState(changePassword, {});
  const [removed, removeAction, removing] = useActionState(deleteAccount, {});

  return (
    <section className={styles.accounts}>
      <h2>관리자 계정</h2>
      <ul className={styles.accountList}>
        {accounts.map((account) => (
          <li key={account.id}>
            <span>
              <b>{account.username}</b>
              {account.id === myId && <em>나</em>}
              <small>{new Date(account.created_at).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" })} 추가</small>
            </span>
            {account.id !== myId && (
              <form
                action={removeAction}
                onSubmit={(e) => {
                  if (!confirm(`${account.username} 계정을 삭제할까요?`)) e.preventDefault();
                }}
              >
                <input type="hidden" name="id" value={account.id} />
                <button type="submit" disabled={removing}>삭제</button>
              </form>
            )}
          </li>
        ))}
      </ul>
      <Message state={removed} />

      <div className={styles.accountForms}>
        <form action={addAction} className={styles.panel}>
          <h3>계정 추가</h3>
          <label htmlFor="add-username">아이디</label>
          <input id="add-username" name="username" minLength={3} maxLength={30} autoComplete="off" autoCapitalize="none" required />
          <NewPasswordFields id="add" />
          <Message state={added} />
          <button type="submit" className="btn btn-green" disabled={adding}>{adding ? "추가 중…" : "계정 추가"}</button>
        </form>
        <form action={changeAction} className={styles.panel}>
          <h3>내 비밀번호 변경</h3>
          <label htmlFor="change-current">현재 비밀번호</label>
          <input id="change-current" name="current_password" type="password" autoComplete="current-password" required />
          <NewPasswordFields id="change" />
          <Message state={changed} />
          <button type="submit" className="btn btn-navy" disabled={changing}>{changing ? "변경 중…" : "비밀번호 변경"}</button>
        </form>
      </div>
    </section>
  );
}
