export function HomeView() {
  return (
    <div className="sc">
      <div className="status">
        <div className="lv">LEVEL 1 · HEALTH STARTER</div>
        <div className="nm">최성우님</div>
        <div className="fire"><svg className="ico" aria-hidden="true"><use href="#i-flame" /></svg>3일째</div>
        <div className="row">
          <div>
            <div style={{ fontSize: "8.5px", color: "rgba(255,255,255,.55)", fontWeight: "700" }}>밀접 포인트</div>
            <div className="pt">1,250<small>{" P"}</small></div>
            <div className="bar"><i style={{ width: "83%" }} /></div>
          </div>
          <div className="ring">
            <svg width="62" height="62">
              <circle cx="31" cy="31" r="26" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="6" />
              <circle cx="31" cy="31" r="26" fill="none" stroke="#19C158" strokeWidth="6" strokeLinecap="round" strokeDasharray="163.4" strokeDashoffset="65" />
            </svg>
            <b>60%<small>DAILY</small></b>
          </div>
        </div>
      </div>
      <div className="c">
        <div className="ct">오늘의 컨디션 체크</div>
        <div className="cs">고민을 선택하면 오늘 믹스에 바로 반영돼요</div>
        <div className="chips">
          <span className="chip on">{" 만성 피로"}</span>
          <span className="chip">{" 눈의 피로"}</span>
          <span className="chip">{" 에너지 부족"}</span>
          <span className="chip on">{" 스트레스"}</span>
        </div>
        <div style={{ marginTop: "8px", padding: "7px 9px", borderRadius: "9px", background: "var(--green-soft)", color: "var(--green-deep)", fontSize: "9px", fontWeight: "700" }}>
          {" AI가 2개 고민을 반영해 오늘의 믹스를 재구성했어요"}
        </div>
      </div>
      <div className="gbtn"><svg className="ico" aria-hidden="true"><use href="#i-nfc" /></svg>자판기 태그하고 수령하기<i>3정 대기</i></div>
      <div className="c">
        <div className="ct">{" 오늘의 루틴 "}<span style={{ float: "right", fontSize: "9.5px", color: "var(--sub)" }}>2/5 완료</span></div>
        <div className="slot" style={{ color: "#19C158" }}>{" 점심"}</div>
        <div className="item">
          <span className="ck" />
          <span className="e"><svg className="sg" viewBox="0 0 34 20" aria-hidden="true"><use href="#softgel" /></svg></span>
          <span className="n">오메가3 rTG<small>혈행 · 눈 건강</small></span>
        </div>
        <div className="item">
          <span className="ck" />
          <span className="e"><svg viewBox="0 0 44 18" aria-hidden="true"><use href="#cap-navy" /></svg></span>
          <span className="n">
            {"코엔자임 Q10 "}
            <span style={{ fontSize: "7.5px", color: "#8B5CF6", background: "#F1EBFE", padding: "1px 5px", borderRadius: "5px" }}>AI 추가</span>
            <small>세포 에너지 생성</small>
          </span>
        </div>
      </div>
    </div>
  );
}

export function MapView() {
  return (
    <div className="sc">
      <div className="seg"><div className="on">{" 자판기 찾기"}</div><div>{" 맛집 추천"}</div></div>
      <div className="map">
        <svg width="100%" height="100%" style={{ position: "absolute", inset: "0", opacity: ".6" }}>
          <path d="M -10 50 Q 90 25 160 70 T 320 55" stroke="#fff" strokeWidth="12" fill="none" />
          <path d="M 30 -10 Q 60 90 22 190" stroke="#fff" strokeWidth="8" fill="none" />
          <path d="M -10 128 L 320 112" stroke="#fff" strokeWidth="15" fill="none" />
          <path d="M 220 -10 Q 205 90 250 190" stroke="#fff" strokeWidth="7" fill="none" />
        </svg>
        <span className="me" />
        {" "}
        <span className="pin" style={{ left: "28%", top: "40%" }}><svg className="ico" aria-hidden="true"><use href="#i-kiosk" /></svg></span>
        <span className="pin" style={{ left: "64%", top: "32%" }}><svg className="ico" aria-hidden="true"><use href="#i-kiosk" /></svg></span>
        <span className="pin" style={{ left: "50%", top: "70%", background: "var(--navy)" }}>
          <svg className="ico" aria-hidden="true"><use href="#i-kiosk" /></svg>
        </span>
        <span className="pin" style={{ left: "80%", top: "76%" }}><svg className="ico" aria-hidden="true"><use href="#i-kiosk" /></svg></span>
        {" "}
        <span className="lbl">{" 서울 강남구 역삼동 기준"}</span>
      </div>
      <div className="navy-banner">
        <div><b>{" 자주 가는 식당에 없나요?"}</b><small>설치를 제안하면 채택 시 5,000P를 드려요</small></div>
        <span style={{ fontSize: "15px" }}>＋</span>
      </div>
      <div className="c mrow">
        <span className="ic"><svg className="ico" aria-hidden="true"><use href="#i-kiosk" /></svg></span>
        <div className="t">
          <b>샐러디 강남점</b>
          <small>서울 강남구 강남대로 123</small>
          <div>
            <span className="tag" style={{ background: "var(--green-soft)", color: "var(--green-deep)" }}>재고 여유</span>
            <span className="tag" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>한산</span>
          </div>
        </div>
        <div className="d">150m<small style={{ display: "block", fontSize: "8px", color: "var(--sub)", fontWeight: "700" }}>길찾기 ›</small></div>
      </div>
      <div className="c mrow">
        <span className="ic"><svg className="ico" aria-hidden="true"><use href="#i-kiosk" /></svg></span>
        <div className="t">
          <b>위워크 선릉 2호점</b>
          <small>서울 강남구 선릉로 521</small>
          <div>
            <span className="tag" style={{ background: "var(--red-soft)", color: "var(--red)" }}>일부 품절</span>
            <span className="tag" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>혼잡</span>
          </div>
        </div>
        <div className="d">450m<small style={{ display: "block", fontSize: "8px", color: "var(--sub)", fontWeight: "700" }}>길찾기 ›</small></div>
      </div>
    </div>
  );
}

export function SocialView() {
  return (
    <div className="sc">
      <div style={{ fontSize: "16px", fontWeight: "900", letterSpacing: "-.02em" }}>함께하는 밀접</div>
      <div className="c">
        <div className="ct">
          {"나의 연속 기록 "}
          <span style={{ float: "right", fontSize: "9.5px", color: "var(--orange)", background: "var(--orange-soft)", padding: "3px 8px", borderRadius: "99px" }}>
            {" 3일째"}
          </span>
        </div>
        <div className="cs" style={{ marginTop: "6px" }}>{"친구와 함께하면 섭취 성공률이 "}<b style={{ color: "var(--green-deep)" }}>2배</b>{" 올라가요!"}</div>
        <div className="week">
          <div><i>·</i>수</div>
          <div><i>·</i>목</div>
          <div><i>·</i>금</div>
          <div><i>·</i>토</div>
          <div className="ok"><i>✓</i>일</div>
          <div className="ok"><i>✓</i>월</div>
          <div className="ok"><i>✓</i>화</div>
        </div>
      </div>
      <div className="navy-banner" style={{ background: "linear-gradient(110deg,#0F1923 55%,#2A3D24)" }}>
        <div><b style={{ color: "#FFD98A" }}>{" 친구 초대하고 선물하기"}</b><small>건강한 영향력을 키워보세요</small></div>
        <span>›</span>
      </div>
      <div className="c" style={{ borderLeft: "3px solid var(--green)" }}>
        <div className="friend">
          <span className="av" style={{ background: "linear-gradient(135deg,#19C158,#0E9F47)" }}>엄</span>
          <div className="t"><b>엄마</b><small>“오늘도 건강 챙기자~”</small></div>
          <span style={{ fontSize: "8.5px", color: "var(--sub)" }}>30분 전</span>
        </div>
        <div className="fbar"><i style={{ width: "100%", background: "var(--green)" }} /></div>
        <div className="fbtn" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>{" 칭찬하기"}</div>
      </div>
      <div className="c">
        <div className="friend">
          <span className="av" style={{ background: "linear-gradient(135deg,#94A3B8,#64748B)" }}>김</span>
          <div className="t"><b>김철수</b><small>“야근이라 힘들다”</small></div>
          <span style={{ fontSize: "8.5px", color: "var(--sub)" }}>오전 9:00</span>
        </div>
        <div className="fbar"><i style={{ width: "33%", background: "var(--orange)" }} /></div>
        <div className="fbtn" style={{ background: "var(--orange-soft)", color: "var(--orange)" }}>{" 콕 찌르기"}</div>
      </div>
    </div>
  );
}

export function MyView() {
  return (
    <div className="sc">
      <div className="seg"><div className="on">기록</div><div>내 정보</div><div>배지</div></div>
      <div className="wallet">
        <div className="top">MY WALLET<span>충전하기</span></div>
        <div className="amt">48,800원</div>
        <div className="auto"><div>{" 자동 충전"}<small>잔액 1만원 미만 시 3만원 자동 결제</small></div><span className="tog" /></div>
      </div>
      <div className="c">
        <div className="ct">
          {"복용 타임라인 "}
          <span style={{ float: "right", fontSize: "8px", letterSpacing: ".06em", color: "var(--sub)" }}>3 ENTRIES</span>
        </div>
        <div className="tl">
          <div><b>밀접 스마트 자판기</b><small>{"맞춤 조제 팩 · 3정 · "}<b style={{ color: "var(--green-deep)" }}>+75P</b></small></div>
          <div><b>밀접 스마트 자판기</b><small>{"아침 루틴 팩 · 2정 · "}<b style={{ color: "var(--green-deep)" }}>+50P</b></small></div>
          <div className="b"><b>수동 기록</b><small>{"유산균 (집 보관분) · "}<b style={{ color: "var(--green-deep)" }}>+15P</b></small></div>
        </div>
      </div>
      <div className="c">
        <div className="ct">{" 나의 배지 컬렉션"}</div>
        <div className="badges">
          <div><i style={{ background: "#EAF1FE" }}><svg className="ico" aria-hidden="true"><use href="#i-flag" /></svg></i>밀접 시작</div>
          <div><i style={{ background: "#FFF1E6" }}><svg className="ico" aria-hidden="true"><use href="#i-flame" /></svg></i>3일 연속</div>
          <div><i style={{ background: "#E7F9EE" }}><svg className="ico" aria-hidden="true"><use href="#i-nfc" /></svg></i>첫 태그</div>
        </div>
      </div>
    </div>
  );
}
