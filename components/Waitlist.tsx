import LeadForm from "./LeadForm";

export default function Waitlist() {
  return (
    <section className="waitlist" id="waitlist">
      <div className="wrap">
        <div className="sec-head center reveal">
          <div className="eyebrow">Coming soon</div>
          <h2 className="h2">밀접, 곧 당신 동네로 갑니다.</h2>
          <p className="lead">먼저 알려주시는 분께 가장 먼저 찾아갈게요.</p>
        </div>
        <div className="wl-grid">
          <div className="wl-card reveal">
            <LeadForm
              kind="notify"
              submitLabel="알림 신청하기"
              doneTitle="알림 신청 완료!"
              doneText="내 주변에 밀접이 생기면 가장 먼저 알려드릴게요."
            >
              <div className="eyebrow">Notify me</div>
              <h3>내 주변에 밀접이 생기면<br />알려드릴게요.</h3>
              <p className="d">주로 생활하는 직장이나 집 근처에 키오스크가 설치되면 가장 먼저 알림을 보내드립니다.</p>
              <span className="gift"><svg className="ico" aria-hidden="true"><use href="#i-gift" /></svg>알림 신청 시 런칭 후 3일치 맞춤 영양제 이용권</span>
              <div className="field"><label htmlFor="nName">이름</label><input id="nName" name="name" maxLength={50} required placeholder="홍길동" /></div>
              <div className="field"><label htmlFor="nArea">주요 생활 지역 (직장 / 집)</label><input id="nArea" name="location" maxLength={100} required placeholder="예: 강남구 역삼동" /></div>
              <div className="field"><label htmlFor="nTel">연락처</label><input id="nTel" name="contact" maxLength={20} type="tel" required placeholder="010-0000-0000" /></div>
              <label className="consent"><input type="checkbox" required />{" 혜택 안내를 위한 개인정보 수집 및 마케팅 정보 수신에 동의합니다."}</label>
            </LeadForm>
          </div>
          <div className="wl-card reveal">
            <LeadForm
              kind="recommend"
              submitLabel="식당 추천 완료"
              buttonClass="btn-navy"
              doneTitle="추천해주셔서 고마워요!"
              doneText="오픈 소식은 남겨주신 연락처로 알려드릴게요."
            >
              <div className="eyebrow">Recommend a spot</div>
              <h3>밀접이 들어왔으면 하는<br />식당을 추천해주세요!</h3>
              <p className="d">추천해주신 곳에 지점이 오픈되면 추첨을 통해 선물을 드려요.</p>
              <span className="gift"><svg className="ico" aria-hidden="true"><use href="#i-gift" /></svg>추첨을 통해 맞춤 영양제 1주일 이용권</span>
              <div className="field"><label htmlFor="rName">추천 식당 상호명</label><input id="rName" name="restaurant_name" maxLength={100} required placeholder="예: 강남 김치찌개" /></div>
              <div className="field"><label htmlFor="rAddr">위치 (주소)</label><input id="rAddr" name="restaurant_location" maxLength={150} required placeholder="예: 서울 강남구 테헤란로 152" /></div>
              <div className="field"><label htmlFor="rTel">내 연락처</label><input id="rTel" name="contact" maxLength={20} type="tel" required placeholder="010-0000-0000" /></div>
              <label className="consent"><input type="checkbox" required />{" 당첨 안내를 위한 개인정보 수집·이용에 동의합니다."}</label>
            </LeadForm>
          </div>
        </div>
      </div>
    </section>
  );
}
