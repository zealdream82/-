"use client";

import { useEffect, useRef, useState } from "react";
import { HomeView, MapView, MyView, SocialView } from "./PhoneViews";

const TABS = [
  {
    id: "home", icon: "#i-nfc", label: "HOME", title: "디스펜서에 태그하고 바로 수령",
    text: "오늘의 컨디션을 체크하면 추천 조합에 반영돼요. 디스펜서에 태그하면 전문가가 확정한 루틴이 한 포에 담겨 나옵니다.",
    navIcon: "#i-home", navLabel: "홈", View: HomeView,
  },
  {
    id: "map", icon: "#i-pin", label: "NEARBY", title: "내 주변 밀접 디스펜서 찾기",
    text: "가까운 제휴 식당·편의점의 디스펜서 위치와 재고, 혼잡도를 확인하세요. 내 건강 프로필에 맞는 식당도 추천해 드려요.",
    navIcon: "#i-pin", navLabel: "주변 찾기", View: MapView,
  },
  {
    id: "social", icon: "#i-users", label: "TOGETHER", title: "소셜 & 루틴 메이트",
    text: "가족, 친구, 동료와 섭취 현황을 공유하고 칭찬하거나 콕 찔러주세요. 친구에게 영양제 교환권을 선물할 수도 있어요.",
    navIcon: "#i-users", navLabel: "함께", View: SocialView,
  },
  {
    id: "my", icon: "#i-chart", label: "MY PAGE", title: "스마트 섭취 기록 & 월렛",
    text: "주·월 단위 섭취 기록과 타임라인, 배지 컬렉션, 선불 월렛 잔액과 자동 충전까지 한 곳에서 관리합니다.",
    navIcon: "#i-user", navLabel: "마이", View: MyView,
  },
];

const AUTO_MS = 5200;

function Icon({ href }: { href: string }) {
  return <svg className="ico" aria-hidden="true"><use href={href} /></svg>;
}

export default function AppShowcase() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!section.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  // 섹션이 보이는 동안 자동으로 넘기고, 사용자가 직접 고르면 멈춥니다.
  useEffect(() => {
    if (!inView || stopped) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % TABS.length), AUTO_MS);
    return () => clearInterval(timer);
  }, [inView, stopped]);

  const select = (i: number) => {
    setActive(i);
    setStopped(true);
  };

  return (
    <section className="app" id="app" ref={section}>
      <div className="wrap">
        <div className="app-grid">
          <div>
            <div className="sec-head reveal" style={{ marginBottom: "34px" }}>
              <div className="eyebrow">MealJeop App</div>
              <h2 className="h2">혼자가 아니라,<br />함께 만드는 영양 루틴</h2>
              <p className="lead">수령, 기록, 탐색, 응원까지. 매일 조금씩 건강해지는 증거를 앱에서 확인하세요.</p>
            </div>
            <div className="tabs reveal" role="tablist">
              {TABS.map((tab, i) => (
                <button key={tab.id} type="button" className={i === active ? "tab on" : "tab"} role="tab" aria-selected={i === active} onClick={() => select(i)}>
                  <span className="ti"><Icon href={tab.icon} /></span>
                  <div>
                    <div className="lab">{tab.label}</div>
                    <h3>{tab.title}</h3>
                    <p>{tab.text}</p>
                  </div>
                </button>
              ))}
            </div>
            <a href="/app" className="btn btn-line" style={{ marginTop: "18px" }}>앱 화면 체험하기 →</a>
          </div>
          <div className="phone-stage reveal">
            <div className="phone">
              <div className="screen">
                <div className="sb"><span>12:41</span><span>●●● ▮</span></div>
                <div className="ah">
                  <div className="l">
                    <span className="m"><Icon href="#i-leaf" /></span>
                    <span className="w">밀접</span>
                    <span className="beta">Beta</span>
                  </div>
                  <div className="r">
                    <span><Icon href="#i-moon" /></span>
                    <span><Icon href="#i-bell" /></span>
                  </div>
                </div>
                {TABS.map(({ id, View }, i) => (
                  <div key={id} className={i === active ? "view on" : "view"}><View /></div>
                ))}
                <div className="nb">
                  {TABS.map((tab, i) => (
                    <div key={tab.id} className={i === active ? "on" : undefined} style={{ cursor: "pointer" }} onClick={() => select(i)}>
                      <Icon href={tab.navIcon} />{tab.navLabel}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="phone-note">개발 중인 앱의 예시 화면이에요. 매장과 친구, 기록은 가상입니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
