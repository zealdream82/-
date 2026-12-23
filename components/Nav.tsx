"use client";

import { useEffect, useState } from "react";
import InstallButton from "./InstallButton";

const LINKS = [
  ["#how", "이용 방법"],
  ["#app", "앱 기능"],
  ["#values", "핵심 가치"],
  ["#partner", "입점 제휴"],
  ["#faq", "FAQ"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={scrolled ? "nav scrolled" : "nav"}>
        <div className="wrap">
          <a href="#top" className="logo" aria-label="밀접 홈">
            <span className="logo-mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 21V11" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M12 12c0-4 3-7 8-7 0 5-3 8-8 7Z" fill="#fff" />
                <path d="M12 14c0-3.2-2.4-5.6-6.5-5.6 0 4 2.4 6.4 6.5 5.6Z" fill="#fff" opacity=".75" />
              </svg>
            </span>
            <span className="logo-word">밀접</span>
            <span className="logo-en">MEALJEOP</span>
          </a>
          <div className="nav-links">
            {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </div>
          <div className="nav-actions">
            <InstallButton />
            <a href="#waitlist" className="btn btn-green">출시 알림 받기</a>
            <button className="menu-btn" type="button" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="#0F1923" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
      <div className={open ? "mobile-menu open" : "mobile-menu"} onClick={() => setOpen(false)}>
        {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <a href="#waitlist" className="btn btn-green">출시 알림 받기</a>
      </div>
    </>
  );
}
