import BusinessTypeField from "./BusinessTypeField";
import LeadForm from "./LeadForm";

export default function Partner() {
  return (
    <section className="partner" id="partner">
      <div className="wrap partner-grid">
        <div>
          <div className="reveal">
            <div className="eyebrow">For Partners</div>
            <h2 className="h2">우리 가게가<br />동네 건강의 거점이 됩니다.</h2>
            <p className="lead">구내식당·식당·편의점에 밀접 디스펜서를 들여보세요. 공간은 그대로, 손님이 다시 찾아올 이유가 하나 더 생깁니다.</p>
          </div>
          <div className="p-list">
            <div className="p-item reveal">
              <div className="pi"><svg className="ico" aria-hidden="true"><use href="#i-revenue" /></svg></div>
              <h3>추가 수익</h3>
              <p>디스펜서 매출에 대한 수익 배분으로 기존 매출 외 부가 수익이 생겨요.</p>
            </div>
            <div className="p-item reveal">
              <div className="pi"><svg className="ico" aria-hidden="true"><use href="#i-repeat" /></svg></div>
              <h3>재방문 동기</h3>
              <p>매일 루틴을 수령하러 오는 손님이 자연스럽게 단골이 됩니다.</p>
            </div>
            <div className="p-item reveal">
              <div className="pi"><svg className="ico" aria-hidden="true"><use href="#i-service" /></svg></div>
              <h3>간단한 운영</h3>
              <p>정수기 필터처럼, 배송된 카트리지를 간단한 교육을 받은 매장 직원이 바꿔 끼우면 돼요.</p>
            </div>
            <div className="p-item reveal">
              <div className="pi"><svg className="ico" aria-hidden="true"><use href="#i-footprint" /></svg></div>
              <h3>작은 공간이면 충분</h3>
              <p>카운터 옆, 정수기 옆 한 켠이면 설치할 수 있는 컴팩트 사이즈.</p>
            </div>
          </div>
          <div className="where reveal">
            <span>{" 식당"}</span>
            <span>{" 편의점"}</span>
            <span>{" 구내식당"}</span>
            <span>{" 학생식당"}</span>
            <span>{" 오피스 라운지"}</span>
            <span>{" 피트니스"}</span>
            <span>{" 샐러드·포케"}</span>
          </div>
        </div>
        <div className="fcard reveal" id="partnerForm">
          <LeadForm
            kind="partner"
            submitLabel="입점 문의하기"
            doneTitle="문의가 접수됐어요"
            doneText="담당자가 영업일 기준 3일 이내에 연락드릴게요."
          >
            <h3>설치 · 입점 문의</h3>
            <p className="fs">남겨주시면 담당자가 순차적으로 연락드립니다.</p>
            <div className="field"><label htmlFor="pName">상호명</label><input id="pName" name="business_name" maxLength={100} required placeholder="예: 초록샐러드 강남점" /></div>
            <BusinessTypeField />
            <div className="field"><label htmlFor="pAddr">위치 (주소)</label><input id="pAddr" name="location" maxLength={150} required placeholder="예: 서울 강남구 강남대로 123" /></div>
            <div className="field"><label htmlFor="pTel">연락처</label><input id="pTel" name="contact" maxLength={20} type="tel" required placeholder="010-0000-0000" /></div>
            <label className="consent"><input type="checkbox" required />{" 문의 응대를 위한 개인정보 수집·이용에 동의합니다."}</label>
          </LeadForm>
        </div>
      </div>
    </section>
  );
}
