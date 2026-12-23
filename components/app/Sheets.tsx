import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { GIFTS, PLACE_CATEGORIES, won } from "./data";
import Icon from "./Icon";
import s from "./app.module.css";
import type { Demo } from "./useDemo";

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <div className={s.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={s.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <span className={s.grip} />
        <button type="button" className={s.close} onClick={onClose} aria-label="닫기"><Icon name="close" size={16} /></button>
        {children}
      </div>
    </div>
  );
}

// 체험 화면 중 유일하게 실제로 접수되는 폼입니다. (Supabase restaurant_recommendations)
function PlaceForm({ app }: { app: Demo }) {
  const [category, setCategory] = useState(PLACE_CATEGORIES[0]);
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const values = { ...Object.fromEntries(new FormData(e.currentTarget)), category };
    setSending(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "recommend", values }),
      });
      if (!res.ok) throw new Error(String(res.status));
      app.closeSheet();
      app.showToast("설치 제안이 접수됐어요. 고맙습니다!");
    } catch {
      setSending(false);
      app.showToast("전송하지 못했어요. 잠시 후 다시 시도해주세요");
    }
  };

  return (
    <form onSubmit={submit} className={s.form}>
      <h2>설치 장소 추천</h2>
      <p>자주 방문하는 식당이나 장소에 밀접 자판기가 설치될 수 있도록 제안해주세요.</p>
      <label htmlFor="place-name">식당/장소 이름</label>
      <input id="place-name" name="restaurant_name" maxLength={100} required placeholder="예: 강남 김치찌개, 회사 라운지" />
      <label htmlFor="place-addr">위치</label>
      <input id="place-addr" name="restaurant_location" maxLength={150} required placeholder="예: 서울 강남구 역삼동" />
      <span className={s.formLabel}>카테고리</span>
      <div className={s.chips}>
        {PLACE_CATEGORIES.map((c) => (
          <button key={c} type="button" className={c === category ? s.chipSolid : s.chip} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <label htmlFor="place-reason">추천 이유 (선택)</label>
      <textarea id="place-reason" name="reason" maxLength={300} rows={3} placeholder="예: 점심시간에 사람이 많고 건강식 메뉴가 있어요." />
      <label htmlFor="place-tel">내 연락처</label>
      <input id="place-tel" name="contact" type="tel" maxLength={20} required placeholder="010-0000-0000" />
      <label className={s.consent}><input type="checkbox" required /> 제안 확인과 안내를 위한 개인정보 수집·이용에 동의합니다.</label>
      <button type="submit" className={s.primary} disabled={sending}>{sending ? "보내는 중…" : "제안하기"}</button>
    </form>
  );
}

function Gift({ app }: { app: Demo }) {
  const [selected, setSelected] = useState(1);
  return (
    <div className={s.gift}>
      <small>SPREAD THE HEALTH</small>
      <h2>건강한 영향력을<br />키워보세요</h2>
      <p>초대받은 친구가 가입 후 건강 분석을 마치면<br /><b>선물하신 영양제 교환권</b>이 지급됩니다.</p>
      {GIFTS.map((g, i) => (
        <button key={g.name} type="button" className={i === selected ? s.giftOn : s.giftItem} aria-pressed={i === selected} onClick={() => setSelected(i)}>
          {g.best && <em>BEST</em>}
          <span className={s.checkCircle}>{i === selected && <Icon name="check" size={14} />}</span>
          <span><b>{g.name}</b><small>{g.desc}</small></span>
          <strong>{won(g.price)}원{g.save && <small>{g.save}</small>}</strong>
        </button>
      ))}
      <button type="button" className={s.primary} onClick={() => { app.closeSheet(); app.showToast("체험 화면이라 결제되지 않아요. 출시 후 만나요!"); }}>
        <Icon name="gift" size={20} />{won(GIFTS[selected].price)}원 결제 및 초대
      </button>
      <p className={s.hint}>체험 화면이라 실제로 결제되지 않아요.</p>
    </div>
  );
}

function Manual({ app }: { app: Demo }) {
  return (
    <form
      className={s.form}
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("name")).trim();
        if (!name) return;
        app.record("수동 기록", name, 15);
        app.closeSheet();
        app.showToast(`${name} 기록 완료 +15P`);
      }}
    >
      <h2>복용 수동 기록</h2>
      <p>집에 있는 영양제를 드셨다면 기록해주세요.</p>
      <label htmlFor="manual-name">영양제 이름</label>
      <input id="manual-name" name="name" maxLength={40} required placeholder="예: 종합비타민, 유산균" />
      <button type="submit" className={s.primary}>기록하기</button>
    </form>
  );
}

export default function Sheets({ app }: { app: Demo }) {
  const { sheet, machine } = app;
  if (sheet === "place") return <Sheet title="설치 장소 추천" onClose={app.closeSheet}><PlaceForm app={app} /></Sheet>;
  if (sheet === "gift") return <Sheet title="선물하기" onClose={app.closeSheet}><Gift app={app} /></Sheet>;
  if (sheet === "manual") return <Sheet title="복용 수동 기록" onClose={app.closeSheet}><Manual app={app} /></Sheet>;
  if (sheet === "charge") {
    return (
      <Sheet title="지갑 충전" onClose={app.closeSheet}>
        <div className={s.form}>
          <h2>지갑 충전</h2>
          <p>현재 체험용 잔액 {won(app.wallet)}원. 실제로 결제되지 않아요.</p>
          <div className={s.amounts}>
            {[10000, 30000, 50000, 100000].map((amount) => <button key={amount} type="button" onClick={() => app.charge(amount)}>+{won(amount)}원</button>)}
          </div>
        </div>
      </Sheet>
    );
  }
  if (sheet === "notice") {
    return (
      <Sheet title="알림" onClose={app.closeSheet}>
        <div className={s.form}>
          <h2>알림</h2>
          {app.notices.map((n) => (
            <div key={n.id} className={n.unread ? s.noticeNew : s.notice}><div className={s.row}><b>{n.title}</b><small>{n.time}</small></div>{n.body}</div>
          ))}
        </div>
      </Sheet>
    );
  }
  if (sheet === "machine" && machine) {
    return (
      <Sheet title={machine.name} onClose={app.closeSheet}>
        <div className={s.form}>
          <h2>{machine.name}</h2>
          <p>{machine.addr} · {machine.dist}</p>
          <div className={s.stats}>
            <span><small>재고</small><b>{machine.stock}</b></span>
            <span><small>혼잡도</small><b>{machine.busy}</b></span>
          </div>
          <button type="button" className={s.primary} onClick={app.openVending}><Icon name="nfc" size={20} />여기서 수령하기</button>
        </div>
      </Sheet>
    );
  }
  return null;
}

export function Vending({ app }: { app: Demo }) {
  const { stage, queue, receipt } = app;
  if (!stage) return null;
  const busy = stage === "tagging" || stage === "dispensing";
  return (
    <div className={s.vending} role="dialog" aria-modal="true" aria-label="자판기 수령 체험">
      <div className={s.row}>
        <b>밀접 스마트 자판기 <small>체험</small></b>
        {!busy && <button type="button" onClick={() => app.setStage(null)} aria-label="닫기"><Icon name="close" size={16} /></button>}
      </div>
      <div className={s.vendingBody}>
        {stage === "queue" && (
          <>
            <h2>수령할 영양제를<br />확인해주세요</h2>
            <ul>{queue.map((q) => <li key={q.id}><span><b>{q.name}</b><small>{q.slot} 루틴</small></span>{won(q.price)}원</li>)}</ul>
            <div className={s.row}><span>지갑에서 차감</span><strong>{won(app.queueSum)}원</strong></div>
            <button type="button" className={s.primary} onClick={() => app.setStage("tagging")}><Icon name="nfc" size={20} />태그 시작</button>
          </>
        )}
        {busy && (
          <div className={s.vendingCenter} role="status">
            <span className={s.pulse}><i /><i /><b><Icon name={stage === "tagging" ? "nfc" : "leaf"} size={40} /></b></span>
            <h2>{stage === "tagging" ? "휴대폰을 자판기에 태그해주세요" : "맞춤 조제 중이에요"}</h2>
            <p>{stage === "tagging" ? "본인 인증과 결제가 한 번에 진행돼요" : "1포에 담아 위생 밀봉하고 있어요"}</p>
          </div>
        )}
        {stage === "done" && (
          <div className={s.vendingCenter}>
            <span className={s.doneMark}><Icon name="check" size={44} /></span>
            <h2>수령 완료!</h2>
            <ul>
              <li><span>조제 수량</span>{receipt.count}정 (1포)</li>
              <li><span>차감 금액</span>{won(receipt.sum)}원</li>
              <li><span>적립 포인트</span>+{receipt.points}P</li>
            </ul>
            <button type="button" className={s.primary} onClick={() => app.setStage(null)}>확인</button>
          </div>
        )}
      </div>
    </div>
  );
}
