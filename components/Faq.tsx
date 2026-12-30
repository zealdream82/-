export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head center reveal"><div className="eyebrow">FAQ</div><h2 className="h2">자주 묻는 질문</h2></div>
        <div className="faq-list">
          <details className="faq reveal">
            <summary>디스펜서에서 영양제를 사도 괜찮은 건가요?</summary>
            <div>2025년 3월부터 본격 시행된 맞춤형 건강기능식품 소분·조합 판매 제도를 기반으로 합니다. 밀접은 관련 법령이 정한 전문가 상담과 소분·조합 기록 관리 절차를 지키는 방식으로 서비스를 준비하고 있어요.</div>
          </details>
          <details className="faq reveal">
            <summary>어떤 영양제를 받을 수 있나요?</summary>
            <div>비타민 B군, 비타민 D, 오메가3, 프로바이오틱스, 마그네슘 등 일상에서 많이 찾는 건강기능식품을 중심으로, 분석과 상담 결과에 따라 아침·점심·저녁 루틴으로 구성됩니다. 공복에 먹는 영양제도 아침 루틴에 담을 수 있게 준비하고 있어요.</div>
          </details>
          <details className="faq reveal">
            <summary>결제는 어떻게 하나요?</summary>
            <div>앱의 선불 월렛을 충전해 두면 디스펜서 태그 시 수령한 1회분만큼만 차감돼요. 잔액이 일정 금액 미만이 되면 자동으로 충전되도록 설정할 수도 있습니다.</div>
          </details>
          <details className="faq reveal">
            <summary>위생은 어떻게 관리되나요?</summary>
            <div>영양제는 밀봉 카트리지에 보관되고, 수령 시점에 필요한 만큼만 꺼내 1포 단위로 위생 밀봉해 드립니다. 카트리지는 정수기 필터처럼 통째로 바꿔 끼우는 방식이에요. 초기에는 밀접 팀이 직접 교체하고, 이후에는 교육받은 매장 직원이 교체할 계획입니다.</div>
          </details>
          <details className="faq reveal">
            <summary>언제, 어디서 이용할 수 있나요?</summary>
            <div>아직 출시 전이에요. 먼저 구내식당 한 곳에서 수요를 확인한 뒤 디스펜서를 만들고, 주변 식당과 편의점으로 넓혀 갈 계획입니다. 출시 알림을 신청하시면 생활 반경에 디스펜서가 설치되는 즉시 가장 먼저 알려드립니다.</div>
          </details>
        </div>
      </div>
    </section>
  );
}
