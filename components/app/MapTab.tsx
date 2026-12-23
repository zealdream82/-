import { useState } from "react";
import { MACHINES, RESTAURANTS } from "./data";
import Icon from "./Icon";
import s from "./app.module.css";
import type { Demo } from "./useDemo";

export default function MapTab({ app }: { app: Demo }) {
  const [mode, setMode] = useState<"machine" | "food">("machine");
  const [query, setQuery] = useState("");
  const keyword = query.trim();
  const machines = MACHINES.filter((m) => (m.name + m.addr).includes(keyword));
  const openMachine = (m: (typeof MACHINES)[number]) => {
    app.setMachine(m);
    app.setSheet("machine");
  };

  return (
    <>
      <div className={s.map}>
        <svg className={s.roads} viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="var(--road)" strokeLinecap="round">
            <path strokeWidth="18" d="M-10 215 420 190" /><path strokeWidth="14" d="M-10 90Q120 60 220 120T420 105" />
            <path strokeWidth="12" d="M60-10Q100 140 50 330" /><path strokeWidth="10" d="M300-10Q275 150 335 330" />
            <path strokeWidth="6" d="M170-10 190 330M-10 270 420 260M-10 150 420 150M245 60 235 330" />
          </g>
          <rect x="105" y="222" width="58" height="30" rx="8" fill="var(--park)" /><rect x="205" y="12" width="72" height="62" rx="12" fill="var(--park)" />
        </svg>
        <span className={s.me} aria-label="내 위치" />
        {MACHINES.map((m) => (
          <button key={m.id} type="button" className={s.marker} style={{ left: `${m.x}%`, top: `${m.y}%` }} onClick={() => openMachine(m)} aria-label={m.name}>
            <Icon name="store" size={18} />
          </button>
        ))}
        <div className={s.segment}>
          <button type="button" className={mode === "machine" ? s.segmentOn : undefined} aria-pressed={mode === "machine"} onClick={() => setMode("machine")}><Icon name="store" size={16} />자판기 찾기</button>
          <button type="button" className={mode === "food" ? s.segmentOn : undefined} aria-pressed={mode === "food"} onClick={() => setMode("food")}><Icon name="utensils" size={16} />맛집 추천</button>
        </div>
      </div>

      <div className={s.mapPanel}>
        <span className={s.grip} />
        {mode === "machine" ? (
          <>
            <label className={s.search}>
              <Icon name="search" size={18} />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="자판기 위치 검색" aria-label="자판기 위치 검색" />
            </label>
            <button type="button" className={s.banner} onClick={() => app.setSheet("place")}>
              <span><b><i style={{ color: "var(--green)" }}><Icon name="pin" size={16} /></i>자주 가는 식당에 없나요?</b><small>밀접 자판기 설치를 추천해주세요!</small></span>
              <em><Icon name="plus" size={20} /></em>
            </button>
            <div className={s.sectionHead}><h2>내 주변 밀접 자판기</h2><span className={s.count}>{machines.length}곳</span></div>
            {machines.map((m) => (
              <button key={m.id} type="button" className={s.place} onClick={() => openMachine(m)}>
                <span className={s.placeIcon}><Icon name="store" size={24} /></span>
                <span className={s.placeText}><b>{m.name}</b><small>{m.addr}</small></span>
                <strong>{m.dist}</strong>
              </button>
            ))}
            {!machines.length && <p className={s.empty}>검색 결과가 없어요.</p>}
          </>
        ) : (
          <>
            <div className={s.sectionHead}><h2>내 건강 프로필에 맞는 식당</h2></div>
            {RESTAURANTS.map((r) => (
              <div key={r.name} className={s.place}>
                <span className={s.score}>{r.score}</span>
                <span className={s.placeText}><b>{r.name}</b><small>{r.type} · {r.note}</small></span>
                <strong>{r.dist}</strong>
              </div>
            ))}
          </>
        )}
        <p className={s.hint}>매장과 위치는 체험용 예시예요.</p>
      </div>
    </>
  );
}
