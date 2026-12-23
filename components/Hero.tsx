export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="reveal">
          <span className="pill"><i>NEW</i>2026 예비창업패키지 선정 · 맞춤 영양 O2O</span>
          <h1>사놓고 안 먹는 영양제는<br />이제 그만.<br /><em>밥 먹은 그 자리에서</em><br />나에게 맞는 한 포.</h1>
          <p className="lead">식당, 편의점, 구내식당 — 식사가 있는 곳 어디든. 밀접 키오스크에 휴대폰을 태그하면 오늘 내 몸에 필요한 영양제가 1포로 즉석 조제돼 나옵니다. 챙겨 다닐 필요도, 쌓아둘 필요도 없어요.</p>
          <div className="hero-cta">
            <a href="#quiz" className="btn btn-green">30초 맞춤 분석 시작하기 →</a>
            {" "}
            <a href="#partner" className="btn btn-line">우리 가게에 설치 문의</a>
          </div>
          <div className="trust">
            <span><i className="dot" /><b>맞춤형 건강기능식품</b>{" 소분 판매 제도 기반"}</span>
            {" "}
            <span><i className="dot" /><b>1포 단위</b>{" 위생 밀봉"}</span>
            {" "}
            <span><i className="dot" />{"선불 월렛 "}<b>1회분 차감</b></span>
          </div>
        </div>
        <div className="hero-visual reveal" aria-hidden="true">
          <div className="kiosk-card">
            <div className="kiosk-label">MEALJEOP SMART KIOSK</div>
            <svg viewBox="0 0 330 520" width="100%" height="100%" style={{ position: "absolute", inset: "0" }} preserveAspectRatio="xMidYMax slice" role="img" aria-label="식당 카운터 위의 밀접 스마트 키오스크">
              <defs>
                <linearGradient id="k-wall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FCFCFB" />
                  <stop offset="1" stopColor="#EDF0ED" />
                </linearGradient>
                <linearGradient id="k-side" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#0B131A" />
                  <stop offset="1" stopColor="#05090D" />
                </linearGradient>
                <linearGradient id="k-cap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2A3A47" />
                  <stop offset="1" stopColor="#131E28" />
                </linearGradient>
                <linearGradient id="k-bay" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#020507" />
                  <stop offset=".7" stopColor="#0D161E" />
                  <stop offset="1" stopColor="#16212B" />
                </linearGradient>
                <linearGradient id="k-top" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#F3EFE8" />
                  <stop offset="1" stopColor="#E3DCD0" />
                </linearGradient>
                <linearGradient id="k-front" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#D8CFC0" />
                  <stop offset="1" stopColor="#C2B6A2" />
                </linearGradient>
                <linearGradient id="k-bowl" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#E3E8E5" />
                </linearGradient>
                <linearGradient id="k-light" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".9" />
                  <stop offset=".6" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <clipPath id="k-scrclip"><rect x="104" y="100" width="116" height="148" rx="7" /></clipPath>
              </defs>
              <rect width="330" height="520" fill="url(#k-wall)" />
              <path d="M330 0H190L330 300Z" fill="url(#k-light)" opacity=".7" />
              <g stroke="#DDE3DF" strokeWidth=".6"><line x1="0" y1="404" x2="330" y2="404" /></g>
              <rect x="0" y="440" width="330" height="16" fill="url(#k-top)" />
              <rect x="0" y="456" width="330" height="64" fill="url(#k-front)" />
              <line x1="0" y1="456.5" x2="330" y2="456.5" stroke="#fff" strokeOpacity=".7" />
              <line x1="0" y1="458" x2="330" y2="458" stroke="#000" strokeOpacity=".05" />
              <ellipse cx="44" cy="444" rx="36" ry="5" fill="#0F1923" opacity=".16" filter="url(#blur6)" />
              <path d="M10 424 Q12 446 44 448 Q76 446 78 424 Z" fill="url(#k-bowl)" stroke="#D5DCD8" strokeWidth=".7" />
              <ellipse cx="44" cy="424" rx="34" ry="5.5" fill="#F8FAF9" stroke="#D5DCD8" strokeWidth=".7" />
              <ellipse cx="44" cy="424" rx="28" ry="3.6" fill="#EDE4D3" />
              <path d="M22 430 Q26 444 44 445" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".8" strokeLinecap="round" />
              <g transform="translate(-14 0)">
                <ellipse cx="170" cy="447" rx="94" ry="7" fill="#0F1923" opacity=".32" filter="url(#blur6)" />
                <path d="M236 66 250 74V434L236 442Z" fill="url(#k-side)" />
                <rect x="88" y="60" width="148" height="384" rx="16" fill="url(#navyBody)" />
                <rect x="88.5" y="60.5" width="147" height="383" rx="15.5" fill="none" stroke="#fff" strokeOpacity=".07" />
                <line x1="90.6" y1="80" x2="90.6" y2="424" stroke="#fff" strokeOpacity=".13" />
                <path d="M104 60h116a16 16 0 0 1 16 16v4H88v-4a16 16 0 0 1 16-16Z" fill="url(#k-cap)" />
                <text x="162" y="73.5" fontFamily="Pretendard,sans-serif" fontSize="6.4" fontWeight="700" letterSpacing="2.2" fill="#fff" fillOpacity=".5" textAnchor="middle">
                  MEALJEOP
                </text>
                <rect x="118" y="84" width="88" height="2" rx="1" fill="#19C158" filter="url(#glow)" opacity=".9" />
                <rect x="118" y="84" width="88" height="2" rx="1" fill="#5BE08F" />
                <rect x="100" y="96" width="124" height="156" rx="10" fill="#04070A" />
                <rect x="104" y="100" width="116" height="148" rx="7" fill="url(#screenG)" />
                <g clipPath="url(#k-scrclip)">
                  <text x="114" y="119" fontFamily="Pretendard,sans-serif" fontSize="6.6" fontWeight="800" letterSpacing="1.3" fill="#5BE08F">
                    TODAY'S MIX
                  </text>
                  <text x="114" y="135" fontFamily="Pretendard,sans-serif" fontSize="11.5" fontWeight="800" fill="#fff">점심 루틴 팩</text>
                  <rect x="113" y="145" width="98" height="19" rx="5" fill="#fff" fillOpacity=".07" />
                  <use href="#softgel" x="118" y="149.5" width="17" height="10" />
                  <text x="141" y="157.4" fontFamily="Pretendard,sans-serif" fontSize="7.3" fontWeight="600" fill="#fff" fillOpacity=".88">
                    오메가3 rTG
                  </text>
                  <text x="205" y="157.4" fontFamily="Pretendard,sans-serif" fontSize="6.6" fill="#fff" fillOpacity=".5" textAnchor="end">1정</text>
                  <rect x="113" y="167" width="98" height="19" rx="5" fill="#fff" fillOpacity=".07" />
                  <use href="#cap-gold" x="117" y="172" width="20" height="8.2" />
                  <text x="141" y="179.4" fontFamily="Pretendard,sans-serif" fontSize="7.3" fontWeight="600" fill="#fff" fillOpacity=".88">
                    비타민 D 2000IU
                  </text>
                  <text x="205" y="179.4" fontFamily="Pretendard,sans-serif" fontSize="6.6" fill="#fff" fillOpacity=".5" textAnchor="end">1정</text>
                  <rect x="113" y="196" width="98" height="17" rx="8.5" fill="#19C158" />
                  <text x="162" y="207" fontFamily="Pretendard,sans-serif" fontSize="6.8" fontWeight="800" fill="#fff" textAnchor="middle">
                    휴대폰을 태그해 주세요
                  </text>
                  <text x="162" y="235" fontFamily="Pretendard,sans-serif" fontSize="5.6" letterSpacing=".6" fill="#fff" fillOpacity=".38" textAnchor="middle">
                    K-01 · 카트리지 정상 · 07:00–22:00
                  </text>
                  <path d="M104 100h58L120 248h-16Z" fill="url(#glare)" />
                </g>
                <circle cx="162" cy="290" r="36" fill="url(#nfcGlow)" />
                <circle cx="162" cy="290" r="25" fill="#081016" stroke="#fff" strokeOpacity=".06" />
                <circle cx="162" cy="290" r="17" fill="none" stroke="#19C158" strokeWidth="2.4" filter="url(#glow)" opacity=".8" />
                <circle cx="162" cy="290" r="17" fill="none" stroke="#5BE08F" strokeWidth="1.3" />
                <g stroke="#5BE08F" strokeWidth="1.5" fill="none" strokeLinecap="round">
                  <path d="M158 285.5a6.5 6.5 0 0 1 0 9" />
                  <path d="M162 282a11 11 0 0 1 0 16" />
                  <path d="M154.5 288.2a2.6 2.6 0 0 1 0 3.6" />
                </g>
                <text x="162" y="326" fontFamily="Pretendard,sans-serif" fontSize="5.8" fontWeight="700" letterSpacing="2" fill="#fff" fillOpacity=".42" textAnchor="middle">
                  TAP · NFC
                </text>
                <rect x="104" y="338" width="116" height="35" rx="6" fill="#060B10" stroke="#fff" strokeOpacity=".05" />
                <rect x="110" y="343" width="15" height="25" rx="3" fill="#fff" fillOpacity=".035" stroke="#fff" strokeOpacity=".09" strokeWidth=".7" />
                <rect x="113" y="362" width="9" height="4.6" rx="2.3" fill="#C8922A" opacity=".92" />
                <rect x="113" y="356" width="9" height="4.6" rx="2.3" fill="#E8D8B4" opacity=".92" />
                <rect x="113" y="350" width="9" height="4.6" rx="2.3" fill="#C8922A" opacity=".92" />
                <rect x="112" y="345" width="1.2" height="21" rx=".6" fill="#fff" opacity=".18" />
                <rect x="131" y="343" width="15" height="25" rx="3" fill="#fff" fillOpacity=".035" stroke="#fff" strokeOpacity=".09" strokeWidth=".7" />
                <rect x="134" y="362" width="9" height="4.6" rx="2.3" fill="#F0C25E" opacity=".92" />
                <rect x="134" y="356" width="9" height="4.6" rx="2.3" fill="#E2A93A" opacity=".92" />
                <rect x="134" y="350" width="9" height="4.6" rx="2.3" fill="#F0C25E" opacity=".92" />
                <rect x="133" y="345" width="1.2" height="21" rx=".6" fill="#fff" opacity=".18" />
                <rect x="152" y="343" width="15" height="25" rx="3" fill="#fff" fillOpacity=".035" stroke="#fff" strokeOpacity=".09" strokeWidth=".7" />
                <rect x="155" y="362" width="9" height="4.6" rx="2.3" fill="#19C158" opacity=".92" />
                <rect x="155" y="356" width="9" height="4.6" rx="2.3" fill="#E9EDE9" opacity=".92" />
                <rect x="154" y="345" width="1.2" height="21" rx=".6" fill="#fff" opacity=".18" />
                <rect x="173" y="343" width="15" height="25" rx="3" fill="#fff" fillOpacity=".035" stroke="#fff" strokeOpacity=".09" strokeWidth=".7" />
                <rect x="176" y="362" width="9" height="4.6" rx="2.3" fill="#F4F6F5" opacity=".92" />
                <rect x="176" y="356" width="9" height="4.6" rx="2.3" fill="#FFFFFF" opacity=".92" />
                <rect x="176" y="350" width="9" height="4.6" rx="2.3" fill="#EEF1EF" opacity=".92" />
                <rect x="175" y="345" width="1.2" height="21" rx=".6" fill="#fff" opacity=".18" />
                <rect x="194" y="343" width="15" height="25" rx="3" fill="#fff" fillOpacity=".035" stroke="#fff" strokeOpacity=".09" strokeWidth=".7" />
                <rect x="197" y="362" width="9" height="4.6" rx="2.3" fill="#1B2733" opacity=".92" />
                <rect x="197" y="356" width="9" height="4.6" rx="2.3" fill="#E8D8B4" opacity=".92" />
                <rect x="196" y="345" width="1.2" height="21" rx=".6" fill="#fff" opacity=".18" />
                <rect x="110" y="386" width="104" height="44" rx="9" fill="url(#k-bay)" />
                <rect x="110.5" y="386.5" width="103" height="43" rx="8.5" fill="none" stroke="#000" strokeOpacity=".5" />
                <use href="#sachet" x="133" y="392" width="58" height="38.7" transform="rotate(-4 162 411)" filter="url(#shSoft)" />
                <path d="M114 430h96" stroke="#fff" strokeOpacity=".12" />
                <rect x="92" y="440" width="140" height="6" rx="3" fill="#05090D" />
              </g>
            </svg>
          </div>
          <div className="phone-float">
            <div className="phone">
              <div className="screen">
                <div className="sb"><span>12:41</span><span>●●● ▮</span></div>
                <div className="ah">
                  <div className="l">
                    <span className="m"><svg className="ico" aria-hidden="true"><use href="#i-leaf" /></svg></span>
                    <span className="w">밀접</span>
                    <span className="beta">Beta</span>
                  </div>
                  <div className="r">
                    <span><svg className="ico" aria-hidden="true"><use href="#i-moon" /></svg></span>
                    <span><svg className="ico" aria-hidden="true"><use href="#i-bell" /></svg></span>
                  </div>
                </div>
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
                      <span className="chip on">{" 스트레스"}</span>
                      <span className="chip">{" 단것 당김"}</span>
                    </div>
                  </div>
                  <div className="gbtn"><svg className="ico" aria-hidden="true"><use href="#i-nfc" /></svg>자판기 태그하고 수령하기<i>2정 대기</i></div>
                  <div className="c">
                    <div className="ct">{" 오늘의 루틴"}</div>
                    <div className="slot" style={{ color: "#F97316" }}>{" 아침"}</div>
                    <div className="item done">
                      <span className="ck">✓</span>
                      <span className="e"><svg viewBox="0 0 44 18" aria-hidden="true"><use href="#cap-gold" /></svg></span>
                      <span className="n">비타민 B군 복합체<small>에너지 대사 · 피로 개선</small></span>
                    </div>
                    <div className="slot" style={{ color: "#19C158" }}>{" 점심"}</div>
                    <div className="item">
                      <span className="ck" />
                      <span className="e"><svg className="sg" viewBox="0 0 34 20" aria-hidden="true"><use href="#softgel" /></svg></span>
                      <span className="n">오메가3 rTG<small>혈행 · 눈 건강</small></span>
                    </div>
                  </div>
                </div>
                <div className="nb">
                  <div className="on"><svg className="ico" aria-hidden="true"><use href="#i-home" /></svg>홈</div>
                  <div><svg className="ico" aria-hidden="true"><use href="#i-pin" /></svg>주변 찾기</div>
                  <div><svg className="ico" aria-hidden="true"><use href="#i-users" /></svg>함께</div>
                  <div><svg className="ico" aria-hidden="true"><use href="#i-user" /></svg>마이</div>
                </div>
              </div>
            </div>
          </div>
          <div className="toast-float"><span className="ic">✓</span><div><b>수령 완료! 2정 · 1포 밀봉</b><span>지갑에서 차감 · +50P 적립</span></div></div>
        </div>
      </div>
    </header>
  );
}
