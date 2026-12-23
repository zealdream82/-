import type { Metadata } from "next";
import { getAdmin } from "@/lib/admin-auth";
import { loadLeads, ROW_LIMIT } from "@/lib/admin-leads";
import { listAdmins } from "@/lib/admin-users";
import { getWeather } from "@/lib/weather";
import Accounts from "./Accounts";
import { logout } from "./actions";
import Dashboard from "./Dashboard";
import LoginForm from "./LoginForm";
import styles from "./admin.module.css";

export const metadata: Metadata = {
  title: "관리자 | 밀접",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const me = await getAdmin();
  if (!me) return <main className={styles.center}><LoginForm /></main>;

  const [leads, accounts, weather] = await Promise.all([loadLeads(), listAdmins(), getWeather()]);
  const now = new Date();
  const date = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "Asia/Seoul" }).format(now);
  const weekday = new Intl.DateTimeFormat("ko-KR", { weekday: "long", timeZone: "Asia/Seoul" }).format(now);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>밀접 관리자</h1>
        <div className={styles.actions}>
          <a href="/">홈페이지</a>
          <a href="/admin">새로고침</a>
          <form action={logout}><button type="submit">로그아웃</button></form>
        </div>
      </header>

      <div className={styles.today}>
        <div>
          <span>오늘</span>
          <strong>{date}</strong>
          <small>{weekday}</small>
        </div>
        <div>
          <span>서울 날씨</span>
          {weather ? (
            <>
              <strong>{weather.icon} {weather.temp}° {weather.label}</strong>
              <small>체감 {weather.feels}° · 최저 {weather.min}° / 최고 {weather.max}° · 강수확률 {weather.rain}%</small>
            </>
          ) : (
            <small>날씨를 불러오지 못했습니다.</small>
          )}
        </div>
      </div>

      {"error" in leads ? <p className={styles.notice}>{leads.error}</p> : <Dashboard sections={leads.sections} rowLimit={ROW_LIMIT} />}
      {accounts ? <Accounts accounts={accounts} myId={me.id} /> : <p className={styles.notice}>관리자 계정 목록을 불러오지 못했습니다.</p>}
    </main>
  );
}
