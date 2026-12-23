import Icon from "./Icon";
import s from "./app.module.css";
import type { Demo } from "./useDemo";

export default function SocialTab({ app }: { app: Demo }) {
  return (
    <>
      <h1 className={s.title}>함께하는 밀접 <em>Beta</em></h1>

      <div className={s.card}>
        <div className={s.row}>
          <h2>나의 연속 기록</h2>
          <span className={s.streakPill}><Icon name="flame" size={16} />{app.streak}일째</span>
        </div>
        <p className={s.sub}>친구들과 함께 챙기면 꾸준히 이어가기 쉬워요!</p>
      </div>

      <button type="button" className={s.banner} onClick={() => app.setSheet("gift")}>
        <span><b style={{ color: "#FFE27A" }}><i><Icon name="gift" size={18} /></i>친구 초대하고 선물하기</b><small>건강한 영향력을 키워보세요</small></span>
        <em><Icon name="right" size={20} /></em>
      </button>

      <div className={s.sectionHead}><h2>내 친구 ({app.friends.length})</h2></div>
      {app.friends.map((f) => {
        const complete = f.done >= f.total;
        return (
          <div key={f.id} className={complete ? s.friendDone : s.friend}>
            <span className={s.avatar} style={{ background: f.color }}>
              {f.name[0]}
              {complete && <i><Icon name="check" size={12} /></i>}
            </span>
            <div>
              <div className={s.row}><b>{f.name} <em>{f.tag}</em></b><small>{f.last}</small></div>
              <p>&ldquo;{f.msg}&rdquo;</p>
              <div className={s.progress}><span><i style={{ width: `${(f.done / f.total) * 100}%` }} /></span><b>{f.done}/{f.total}</b></div>
              <button type="button" className={complete ? s.praise : s.poke} disabled={f.cheered} onClick={() => app.cheer(f)}>
                <Icon name={complete ? "hand" : "bell"} size={16} />
                {complete ? (f.cheered ? "칭찬했어요" : "칭찬하기") : f.cheered ? "콕 찔렀어요" : "콕 찌르기"}
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}
