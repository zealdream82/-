export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fl">
          <a href="#top" className="logo">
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
          <p>식사가 있는 모든 공간을 건강의 거점으로.<br />맞춤형 건강기능식품 O2O 디스펜싱 플랫폼</p>
          <p className="legal">
            상호 밀접(MealJeop) · 대표 최성우 · 사업자등록번호 준비 중
            <br />
            문의 <a href="mailto:zealdream@gmail.com">zealdream@gmail.com</a> · © 2026 MealJeop. All rights reserved.
            <br />
            건강기능식품은 질병의 예방 및 치료를 위한 의약품이 아닙니다.
          </p>
        </div>
        <div className="fr">
          <div><b>서비스</b><a href="#how">이용 방법</a><a href="#app">앱 기능</a><a href="#quiz">맞춤 분석</a></div>
          <div><b>파트너</b><a href="#partner">입점 문의</a><a href="#waitlist">식당 추천</a></div>
          <div><b>고객지원</b><a href="#faq">FAQ</a><a href="#waitlist">출시 알림</a></div>
        </div>
      </div>
    </footer>
  );
}
