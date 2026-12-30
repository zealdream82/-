export default function PricingModel() {
  return (
    <section>
      <div className="wrap">
        <div className="sec-head center reveal">
          <div className="eyebrow">Pay as you take</div>
          <h2 className="h2">충전해 두고, 먹은 만큼만.</h2>
          <p className="lead">큰 통을 미리 살 필요가 없어요. 선불 월렛을 충전해 두면 디스펜서에서 수령할 때마다 1회분씩만 차감됩니다.</p>
        </div>
        <div className="model-grid">
          <div className="model-card dark reveal">
            <div className="eyebrow">Prepaid Wallet</div>
            <h3>카페 선불카드처럼<br />간편하게, 1회분 단위로</h3>
            <p>수령 대기열을 확인하고 태그하면 그날 받은 만큼만 지갑에서 빠져나가요. 잔액이 부족하면 자동 충전으로 끊김 없이.</p>
            <div className="flow">
              <div>월렛 충전<small>1만 · 3만 · 5만원</small></div>
              <span>→</span>
              <div>식사 자리에서 태그<small>본인 인증 + 결제</small></div>
              <span>→</span>
              <div>1회분 차감<small>받은 만큼만</small></div>
            </div>
          </div>
          <div className="model-card light reveal">
            <div className="eyebrow">Rewards</div>
            <h3>꾸준할수록 쌓이는<br />밀접 포인트</h3>
            <p>오늘 먹었다는 기록이 곧 보상이 됩니다. 레벨, 스트릭, 배지로 습관이 게임처럼 이어져요.</p>
            <div className="perks">
              <div className="perk"><b>+25P / 정</b><small>디스펜서 수령 시</small></div>
              <div className="perk"><b>+15P</b><small>보유분 수동 기록 시</small></div>
              <div className="perk"><b>+200P</b><small>3일 연속 스트릭 보너스</small></div>
              <div className="perk"><b>+5,000P</b><small>설치 제안 채택 시</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
