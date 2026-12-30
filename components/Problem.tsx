export default function Problem() {
  return (
    <section className="problem">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="eyebrow">Why MealJeop</div>
          <h2 className="h2">영양제를 못 챙기는 건<br />의지가 약해서가 아닙니다.</h2>
          <p className="lead">사는 순간과 먹는 순간이 너무 멀리 떨어져 있기 때문이에요. 밀접은 그 거리를 '식사하는 그 자리'로 좁힙니다.</p>
          <p className="src">영양제를 사 본 31명 중 <b>24명</b>이 꾸준히 먹기 어렵다고 답했어요. <span>밀접 자체 설문, 2026년, 전체 응답 35명</span></p>
        </div>
        <div className="prob-grid">
          <div className="prob reveal">
            <div className="num">PROBLEM 01</div>
            <h3>큰 통으로 샀는데<br />절반도 못 먹고 방치</h3>
            <p>한 달치, 석 달치 단위로 사다 보니 유통기한이 지나거나 서랍 속 재고가 됩니다.</p>
            <div className="ic"><svg className="ico" aria-hidden="true"><use href="#i-stock" /></svg></div>
          </div>
          <div className="prob reveal">
            <div className="num">PROBLEM 02</div>
            <h3>개별 포장을 챙겨 다니는<br />번거로움</h3>
            <p>출근 가방, 사무실 서랍, 식당까지. 정작 밥 먹고 나면 집에 두고 온 걸 깨닫죠.</p>
            <div className="ic"><svg className="ico" aria-hidden="true"><use href="#i-bag" /></svg></div>
          </div>
          <div className="prob reveal">
            <div className="num">PROBLEM 03</div>
            <h3>지금 나에게 맞는지<br />확신이 없는 조합</h3>
            <p>컨디션은 매일 바뀌는데 영양제 조합은 한 번 사면 그대로. 겹치는 성분도 많습니다.</p>
            <div className="ic"><svg className="ico" aria-hidden="true"><use href="#i-mismatch" /></svg></div>
          </div>
        </div>
        <div className="insight reveal">
          <p>밀접의 해답은 단순합니다.<br /><span>먹는 곳에 영양제를 둔다.</span></p>
          <small>하루에 한 번은 꼭 밥을 먹으니까요. 식사가 있는 공간을 건강의 거점으로 바꾸는 것, 그게 밀접이 하는 일입니다.</small>
        </div>
      </div>
    </section>
  );
}
