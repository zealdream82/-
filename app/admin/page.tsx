import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin-auth";
import { loadLeads, ROW_LIMIT } from "@/lib/admin-leads";
import { logout } from "./actions";
import Dashboard from "./Dashboard";
import LoginForm from "./LoginForm";
import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: "관리자 | 밀접",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isAdmin())) return <main className={styles.center}><LoginForm /></main>;

  const result = await loadLeads();
  const today = new Intl.DateTimeFormat("ko-KR", { dateStyle: "full", timeZone: "Asia/Seoul" }).format(new Date());
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>밀접 관리자</h1>
          <p className={styles.today}>{today}</p>
        </div>
        <div className={styles.actions}>
          <a href="/">홈페이지</a>
          <a href="/admin">새로고침</a>
          <form action={logout}><button type="submit">로그아웃</button></form>
        </div>
      </header>
      {"error" in result ? <p className={styles.notice}>{result.error}</p> : <Dashboard sections={result.sections} rowLimit={ROW_LIMIT} />}
    </main>
  );
}
