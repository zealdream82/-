import { useState } from "react";
import { BADGES, won } from "./data";
import Icon, { type IconName } from "./Icon";
import s from "./app.module.css";
import type { Demo, MyTab as MyTabName } from "./useDemo";

const TABS: [MyTabName, IconName][] = [["기록", "history"], ["내 정보", "user"], ["배지", "medal"]];
const DAY = 24 * 60 * 60 * 1000;

function Records({ app }: { app: Demo }) {
  const [monthly, setMonthly] = useState(false);
  const { level } = app;
  // 오늘을 마지막 칸으로 하는 최근 7일. 하나라도 챙긴 날을 채웁니다.
  const days = Array.from({ length: 7 }, (_, i) => ({
    label: new Intl.DateTimeFormat("ko-KR", { weekday: "short", timeZone: "Asia/Seoul" }).format(Date.now() - (6 - i) * DAY),
    ok: app.days[23 + i],
  }));
  const percent = Math.round((monthly ? app.days.filter(Boolean).length / 30 : days.filter((d) => d.ok).length / 7) * 100);

  return (
    <>
      <div className={s.card}>
        <div className={s.level}>
          <span><Icon name="sprout" size={30} /></span>
          <div><b>Level {level.number} {level.name}</b><small>다음 등급까지 {won(Math.max(0, level.to - app.points))}P</small></div>
          <strong>{won(app.points)}<small>P</small></strong>
        </div>
        <div className={s.bigBar}><i style={{ width: `${Math.min(100, ((app.points - level.from) / (level.to - level.from)) * 100)}%` }} /></div>
      </div>

      <div className={s.card}>
        <div className={s.row}>
          <div>
            <h2>내 몸 영양 충전도</h2>
            <div className={s.period}>
              <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)}>주간</button>
              <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)}>월간</button>
            </div>
          </div>
          <div className={s.percent}>
            <strong>{percent}%</strong><small> / 100</small>
            <em className={percent >= 70 ? s.good : s.care}>{percent >= 70 ? "좋아요" : "관심 필요"}</em>
          </div>
        </div>
        <div className={s.week}>
          {days.map((d, i) => (
            <span key={i} className={d.ok ? s.dayOn : undefined}><i><Icon name={d.ok ? "check" : "close"} size={14} /></i>{d.label}</span>
          ))}
        </div>
        {percent < 70 && <p className={s.warning}><Icon name="warning" size={20} />깜빡하지 않도록 오늘 루틴을 챙겨보세요.</p>}
      </div>

      <div className={s.card}>
        <h2>복용 수동 기록</h2>
        <p className={s.sub}>자판기 외 섭취분 기록 시 +15P</p>
        <div className={s.recordButtons}>
          <button type="button" onClick={() => app.showToast("사진 기록은 출시 후 이용할 수 있어요")}><i><Icon name="camera" size={20} /></i>사진 기록</button>
          <button type="button" onClick={() => app.setSheet("manual")}><i><Icon name="pen" size={20} /></i>직접 입력</button>
        </div>
      </div>

      <div className={s.sectionHead}><h2>복용 타임라인</h2><span className={s.entries}>{app.timeline.length} ENTRIES</span></div>
      <div className={s.card}>
        {!app.timeline.length && <p className={s.empty}>아직 기록이 없어요.</p>}
        {app.timeline.map((t) => (
          <div key={t.id} className={s.line}>
            <div><b>{t.source}</b><small>{t.detail}</small></div>
            <div><small>{t.time}</small><strong>+{t.points}P</strong></div>
          </div>
        ))}
      </div>
    </>
  );
}

function Profile({ app }: { app: Demo }) {
  return (
    <>
      <div className={s.card}>
        <div className={s.row}>
          <h2>건강 프로필</h2>
          <a className={s.smallButton} href="/#quiz">맞춤 분석</a>
        </div>
        <div className={s.stats}>
          <span><small>키</small><b>170</b> cm</span>
          <span><small>몸무게</small><b>65</b> kg</span>
        </div>
      </div>

      <div className={s.wallet}>
        <div className={s.row}><span>MY WALLET</span><button type="button" onClick={() => app.setSheet("charge")}>충전하기</button></div>
        <strong>{won(app.wallet)}원</strong>
        <small>체험용 잔액이에요. 실제 돈이 아니에요.</small>
      </div>

      <div className={s.card}>
        <h2>나의 장소</h2>
        <div className={s.myPlace}><span style={{ color: "var(--blue)", background: "var(--blue-soft)" }}><Icon name="home" size={20} /></span><div><small>집</small>등록된 주소가 없습니다</div></div>
        <div className={s.myPlace}><span style={{ color: "var(--orange)", background: "var(--orange-soft)" }}><Icon name="briefcase" size={20} /></span><div><small>직장</small>등록된 주소가 없습니다</div></div>
      </div>

      <div className={s.card}>
        <h2>포인트 적립 내역</h2>
        {app.pointLog.slice(0, 6).map((p) => (
          <div key={p.id} className={s.line}><div><b>{p.label}</b><small>{p.date}</small></div><strong>+{won(p.points)} P</strong></div>
        ))}
      </div>

      <div className={s.links}>
        <a href="/#waitlist">출시 알림 신청</a><a href="/#faq">자주 묻는 질문</a><a href="/">홈페이지 보기</a>
      </div>
    </>
  );
}

function BadgeList({ app }: { app: Demo }) {
  return (
    <div className={s.badgeGrid}>
      {BADGES.map((b) => {
        const got = app.badges.includes(b.id);
        return (
          <div key={b.id} className={got ? s.badge : s.badgeLocked}>
            <span style={got ? { color: b.color, background: `${b.color}22` } : undefined}><Icon name={b.icon} size={24} /></span>
            <b>{b.name}</b>
            <small>{got ? b.desc : "아직 얻지 못했어요"}</small>
          </div>
        );
      })}
    </div>
  );
}

export default function MyTab({ app }: { app: Demo }) {
  return (
    <>
      <div className={s.myTabs}>
        {TABS.map(([name, icon]) => (
          <button key={name} type="button" aria-pressed={app.myTab === name} onClick={() => app.setMyTab(name)}><Icon name={icon} size={22} />{name}</button>
        ))}
      </div>
      {app.myTab === "기록" && <Records app={app} />}
      {app.myTab === "내 정보" && <Profile app={app} />}
      {app.myTab === "배지" && <BadgeList app={app} />}
    </>
  );
}
