import { useState } from "react";
import { BADGES, CONCERNS, SLOTS, won } from "./data";
import Icon, { type IconName } from "./Icon";
import s from "./app.module.css";
import type { Demo } from "./useDemo";

const SLOT_STYLE: Record<string, { icon: IconName; color: string }> = {
  아침: { icon: "sun", color: "var(--orange)" },
  점심: { icon: "utensils", color: "var(--green-deep)" },
  저녁: { icon: "moon", color: "var(--blue)" },
};

const VIEWBOX: Record<string, string> = { softgel: "0 0 34 20", tablet: "0 0 22 22" };

function Ring({ percent }: { percent: number }) {
  const length = 2 * Math.PI * 34;
  return (
    <div className={s.ring}>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="7" />
        <circle cx="40" cy="40" r="34" fill="none" stroke="var(--green)" strokeWidth="7" strokeLinecap="round" strokeDasharray={length} strokeDashoffset={length * (1 - percent / 100)} opacity={percent ? 1 : 0} />
      </svg>
      <b>{percent}%</b>
    </div>
  );
}

export default function HomeTab({ app }: { app: Demo }) {
  const [open, setOpen] = useState(true);
  const { level, points } = app;
  const toNext = Math.max(0, level.to - points);

  return (
    <>
      <div className={s.demoNote}>
        출시 전 체험 화면이에요. 실제 결제와 수령은 되지 않아요. 루틴과 컨디션 등 이용 기록은 이름 없이 저장되며 서비스 개선에 쓰여요. <a href="/#waitlist">출시 알림 받기</a>
      </div>

      <div className={s.status}>
        <div>
          <span className={s.statusLabel}>MY STATUS</span>
          <strong className={s.statusName}>김밀접님 <em>Lv. {level.number}</em></strong>
          <span className={s.statusSub}>밀접 포인트</span>
          <span className={s.statusPoint}><Icon name="coins" size={24} />{won(points)}<small>P</small></span>
          <span className={s.levelBar}><i style={{ width: `${Math.min(100, ((points - level.from) / (level.to - level.from)) * 100)}%` }} /></span>
          <span className={s.statusHint}>다음 레벨까지 {won(toNext)}P</span>
        </div>
        <div className={s.statusRight}>
          <span className={s.streak}><Icon name="flame" size={18} />{app.streak}일</span>
          <small>연속 섭취 중</small>
          <Ring percent={app.percent} />
        </div>
      </div>

      <button type="button" className={s.primary} onClick={app.openVending}>
        <span className={s.primaryIcon}><Icon name="nfc" size={22} /></span>
        자판기 태그하고 수령하기
      </button>

      <div className={s.card}>
        <div className={s.row}>
          <h2>오늘의 루틴 <small>{app.taken}/{app.routine.length}</small></h2>
          <button type="button" className={s.roundButton} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "루틴 접기" : "루틴 펼치기"}>
            <Icon name={open ? "up" : "down"} size={16} />
          </button>
        </div>
        {open && SLOTS.map((slot) => (
          <div key={slot} className={s.slot}>
            <span className={s.slotName} style={{ color: SLOT_STYLE[slot].color }}><Icon name={SLOT_STYLE[slot].icon} size={16} />{slot}</span>
            {app.routine.filter((r) => r.slot === slot).map((item) => (
              <button key={item.id} type="button" className={item.taken ? s.itemDone : s.item} onClick={() => app.take(item)} aria-pressed={item.taken}>
                <span className={s.checkCircle}>{item.taken && <Icon name="check" size={14} />}</span>
                <span className={s.itemText}><b>{item.name}{item.concern && <em>맞춤 추가</em>}</b><small>{item.desc}</small></span>
                <svg className={s.pill} viewBox={VIEWBOX[item.pill] ?? "0 0 44 18"} aria-hidden="true"><use href={`#${item.pill}`} /></svg>
              </button>
            ))}
          </div>
        ))}
        <p className={s.hint}>직접 체크하면 +15P, 자판기에서 받으면 1정당 +25P</p>
      </div>

      <div className={s.card}>
        <h2>오늘의 컨디션 체크</h2>
        <p className={s.sub}>고민을 고르면 오늘 루틴에 바로 반영돼요</p>
        <div className={s.chips}>
          {Object.keys(CONCERNS).map((name) => {
            const on = app.routine.some((r) => r.concern === name);
            return <button key={name} type="button" className={on ? s.chipOn : s.chip} aria-pressed={on} onClick={() => app.toggleConcern(name)}>{name}</button>;
          })}
        </div>
      </div>

      <div className={s.sectionHead}>
        <h2><span style={{ color: "var(--gold)" }}><Icon name="medal" size={20} /></span>나의 배지 컬렉션</h2>
        <button type="button" onClick={() => { app.setMyTab("배지"); app.setTab("my"); }}>전체보기</button>
      </div>
      <div className={s.badgeRow}>
        {BADGES.filter((b) => app.badges.includes(b.id)).map((b) => (
          <div key={b.id} className={s.badge}>
            <span style={{ color: b.color, background: `${b.color}22` }}><Icon name={b.icon} size={22} /></span>
            <b>{b.name}</b>
            <small>{b.desc}</small>
          </div>
        ))}
      </div>
    </>
  );
}
