export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head center reveal"><div className="eyebrow">FAQ</div><h2 className="h2">자주 묻는 질문</h2></div>
        <div className="faq-list">
          <details className="faq reveal">
            <summary>키오스크에서 영양제를 사도 괜찮은 건가요?</summary>
            <div>2025년 3월부터 본격 시행된 맞춤형 건강기능식품 소분·조합 판매 제도를 기반으로 합니다. 밀접은 관련 법령이 정한 전문가 상담과 소분·조합 기록 관리 절차를 지키는 방식으로 서비스를 준비하고 있어요.</div>
          </details>
          <details className="faq reveal">
            <summary>어떤 영양제를 받을 수 있나요?</summary>
            <div>비타민 B군, 비타민 D, 오메가3, 프로바이오틱스, 마그네슘 등 일상에서 많이 찾는 건강기능식품을 중심으로, 분석과 상담 결과에 따라 아침·점심·저녁 루틴으로 구성됩니다.</div>
          </details>
          <details className="faq reveal">
            <summary>결제는 어떻게 하나요?</summary>
            <div>앱의 선불 월렛을 충전해 두면 키오스크 태그 시 수령한 1회분만큼만 차감돼요. 잔액이 일정 금액 미만이 되면 자동으로 충전되도록 설정할 수도 있습니다.</div>
          </details>
          <details className="faq reveal">
            <summary>위생은 어떻게 관리되나요?</summary>
            <div>영양제는 밀봉 카트리지에 보관되고, 수령 시점에 필요한 만큼만 꺼내 1포 단위로 위생 밀봉해 드립니다. 카트리지는 전담 매니저가 정기적으로 교체·관리해요.</div>
          </details>
          <details className="faq reveal">
            <summary>언제, 어디서 이용할 수 있나요?</summary>
            <div>현재 첫 실증 매장을 준비하고 있어요. 출시 알림을 신청하시면 생활 반경에 키오스크가 설치되는 즉시 가장 먼저 알려드립니다.</div>
          </details>
        </div>
      </div>
    </section>
  );
}
