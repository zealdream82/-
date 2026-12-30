"use client";

import { useState } from "react";
import Options from "./Options";
import { showToast } from "./Toast";

type Supplement = { name: string; effect: string; time: "아침" | "점심" | "저녁" };

const BASE: Supplement[] = [
  { name: "비타민 B군 복합체", effect: "에너지 대사 · 피로 개선", time: "아침" },
  { name: "오메가3 rTG", effect: "혈행 · 눈 건강", time: "점심" },
];

const BY_CONCERN: Record<string, Supplement> = {
  "만성 피로": { name: "코엔자임 Q10", effect: "세포 에너지 생성", time: "점심" },
  "눈의 피로": { name: "루테인지아잔틴", effect: "눈 피로 · 황반 보호", time: "점심" },
  "수면 질": { name: "마그네슘 350mg", effect: "수면 · 근육 이완", time: "저녁" },
  "면역력": { name: "비타민 D 2000IU", effect: "뼈 건강 · 면역", time: "점심" },
  "장 건강": { name: "프로바이오틱스 17종", effect: "장 건강 · 면역", time: "아침" },
  "스트레스": { name: "L-테아닌 200mg", effect: "긴장 완화 · 집중", time: "저녁" },
  "뼈·관절": { name: "칼슘 · 비타민 K2", effect: "뼈 건강", time: "저녁" },
};

const TIME_ORDER = { 아침: 0, 점심: 1, 저녁: 2 };

const CAPSULES = [
  { href: "#cap-gold", viewBox: "0 0 44 18" },
  { href: "#softgel", viewBox: "0 0 34 20", width: "22px" },
  { href: "#cap-navy", viewBox: "0 0 44 18" },
  { href: "#cap-green", viewBox: "0 0 44 18" },
  { href: "#tablet", viewBox: "0 0 22 22", width: "22px" },
];

const EMPTY = { sex: [], age: [], concern: [], meal: [], now: [] } as Record<"sex" | "age" | "concern" | "meal" | "now", string[]>;

function buildMix(concerns: string[]) {
  return [...BASE, ...concerns.map((c) => BY_CONCERN[c])]
    .sort((a, b) => TIME_ORDER[a.time] - TIME_ORDER[b.time])
    .slice(0, CAPSULES.length);
}

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(EMPTY);

  const bind = (key: keyof typeof EMPTY) => ({
    selected: answers[key],
    onChange: (value: string[]) => setAnswers((prev) => ({ ...prev, [key]: value })),
  });

  const next = () => {
    if (step === 0 && (!answers.sex.length || !answers.age.length)) return showToast("성별과 연령대를 선택해주세요");
    if (step === 1 && !answers.concern.length) return showToast("하나 이상 선택해주세요");
    if (step === 2 && !answers.meal.length) return showToast("식사 장소를 선택해주세요");
    setStep(step + 1);
  };
  const restart = () => {
    setAnswers(EMPTY);
    setStep(0);
  };

  const prevButton = <button type="button" className="btn btn-line" onClick={() => setStep(step - 1)}>이전</button>;

  return (
    <section id="quiz">
      <div className="wrap quiz-wrap">
        <div className="reveal">
          <div className="eyebrow">Find your balance</div>
          <h2 className="h2">나만의 영양 밸런스,<br />30초면 충분해요.</h2>
          <p className="lead">몇 가지 질문에 답하면 지금 나에게 필요한 기본 조합을 미리 보여드려요.</p>
          <div className="qpoints">
            <div><i>1</i><span><b>기본 정보</b><small>성별과 연령대에 따라 필요량이 달라져요.</small></span></div>
            <div><i>2</i><span><b>요즘 고민</b><small>피로, 수면, 눈, 장 건강 등 해결하고 싶은 것.</small></span></div>
            <div><i>3</i><span><b>식사 패턴</b><small>주로 어디서 식사하는지에 따라 수령 동선을 설계해요.</small></span></div>
          </div>
        </div>
        <div className="quiz reveal">
          <div className="q-top">
            <span className="q-step">{step < 3 ? `STEP 0${step + 1} / 03` : "RESULT"}</span>
            <span className="q-prog"><i style={{ width: `${Math.min(100, (step + 1) * 33.4)}%` }} /></span>
          </div>

          {step === 0 && (
            <div className="q-pane on" key="0">
              <h3>기본적인 정보를<br />알려주세요.</h3>
              <div className="q"><span>Q1.</span> 성별</div>
              <Options options={["남성", "여성"]} {...bind("sex")} />
              <div className="q"><span>Q2.</span> 연령대</div>
              <Options options={["20대", "30대", "40대", "50대 이상"]} {...bind("age")} />
              <div className="q-nav"><button type="button" className="btn btn-green" onClick={next}>다음으로</button></div>
            </div>
          )}

          {step === 1 && (
            <div className="q-pane on" key="1">
              <h3>
                요즘 가장 신경 쓰이는<br />
                컨디션은요? <span style={{ fontSize: "14px", color: "var(--sub)", fontWeight: 700 }}>(복수 선택)</span>
              </h3>
              <Options options={Object.keys(BY_CONCERN)} multiple style={{ marginTop: "22px" }} {...bind("concern")} />
              <div className="q-nav">
                {prevButton}
                <button type="button" className="btn btn-green" onClick={next}>다음으로</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="q-pane on" key="2">
              <h3>평일 식사는<br />주로 어디서 하세요?</h3>
              <Options options={["회사 구내식당", "학생식당", "회사·학교 근처 식당", "편의점", "집 · 도시락"]} style={{ marginTop: "22px" }} {...bind("meal")} />
              <div className="q"><span>Q.</span> 지금 영양제를 드시고 계신가요?</div>
              <Options options={["매일 챙겨 먹어요", "사놓고 자주 잊어요", "아직 안 먹어요"]} {...bind("now")} />
              <div className="q-nav">
                {prevButton}
                <button type="button" className="btn btn-green" onClick={next}>결과 보기</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="q-pane on" key="3">
              <div className="score">
                <span className="big">{86 + Math.min(answers.concern.length, 4) * 2}</span>
                <span>
                  <b style={{ display: "block", fontSize: "16px", color: "var(--ink)" }}>라이프스타일 매칭 점수</b>
                  <small style={{ color: "var(--sub)", fontSize: "13px" }}>{answers.meal[0]} 동선에 맞춰 수령 루틴을 설계했어요</small>
                </span>
              </div>
              <div className="mix">
                {buildMix(answers.concern).map((item, i) => (
                  <div key={item.name}>
                    <span className="e">
                      <svg viewBox={CAPSULES[i].viewBox} style={{ width: CAPSULES[i].width }}><use href={CAPSULES[i].href} /></svg>
                    </span>
                    <b>{item.name}<small>{item.effect}</small></b>
                    <em>{item.time}</em>
                  </div>
                ))}
              </div>
              <div className="note">※ 미리보기용 예시 조합입니다. 실제 조합은 이용 시 전문가 상담을 거쳐 확정됩니다.</div>
              <div className="q-nav">
                <button type="button" className="btn btn-line" onClick={restart}>다시 하기</button>
                <a href="#waitlist" className="btn btn-green">출시 알림 받기</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
