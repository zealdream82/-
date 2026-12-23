"use client";

import { useEffect, useRef, useState } from "react";
import HomeTab from "./HomeTab";
import Icon, { type IconName } from "./Icon";
import MapTab from "./MapTab";
import MyTab from "./MyTab";
import Sheets, { Vending } from "./Sheets";
import SocialTab from "./SocialTab";
import s from "./app.module.css";
import { useDemo, type Tab } from "./useDemo";
import type { AppState } from "@/lib/app-state";

const NAV: [Tab, IconName, string][] = [
  ["home", "home", "홈"],
  ["map", "pin", "주변 찾기"],
  ["social", "users", "함께"],
  ["my", "user", "마이페이지"],
];

const DARK_KEY = "mealjeop-dark";

export default function MealJeopApp({ initial }: { initial: AppState }) {
  const app = useDemo(initial);
  const [dark, setDark] = useState(false);
  const main = useRef<HTMLElement>(null);

  useEffect(() => setDark(localStorage.getItem(DARK_KEY) === "1"), []);
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#141C24" : "#FFFFFF");
  }, [dark]);
  useEffect(() => {
    main.current?.scrollTo(0, 0);
  }, [app.tab, app.myTab]);

  const toggleDark = () => {
    localStorage.setItem(DARK_KEY, dark ? "0" : "1");
    setDark(!dark);
  };

  return (
    <div className={s.root} data-dark={dark || undefined}>
      <header className={s.header}>
        <span className={s.logo}><Icon name="leaf" size={20} /></span>
        <b>밀접</b>
        <em>Beta</em>
        <button type="button" onClick={toggleDark} aria-label={dark ? "밝은 화면으로" : "어두운 화면으로"}><Icon name={dark ? "sun" : "moon"} /></button>
        <button type="button" onClick={() => app.setSheet("notice")} aria-label="알림">
          <Icon name="bell" />
          {app.notices.some((n) => n.unread) && <i />}
        </button>
      </header>

      <main ref={main} className={app.tab === "map" ? s.mainFlush : s.main}>
        {app.tab === "home" && <HomeTab app={app} />}
        {app.tab === "map" && <MapTab app={app} />}
        {app.tab === "social" && <SocialTab app={app} />}
        {app.tab === "my" && <MyTab app={app} />}
      </main>

      <nav className={s.nav}>
        {NAV.map(([tab, icon, label]) => (
          <button key={tab} type="button" aria-current={app.tab === tab ? "page" : undefined} onClick={() => app.setTab(tab)}>
            <Icon name={icon} size={24} />
            {label}
          </button>
        ))}
      </nav>

      <Sheets app={app} />
      <Vending app={app} />
      <div className={app.toast ? s.toastOn : s.toast} role="status">{app.toast}</div>
    </div>
  );
}
