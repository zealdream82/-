// 앱 화면에 쓰는 상품·배지 목록과 예시 데이터. 매장과 친구는 모두 가상입니다.
// 가격은 서버(lib/app-state.ts)에서도 이 값을 기준으로 계산합니다.

export type Slot = "아침" | "점심" | "저녁";
export type RoutineItem = {
  id: string;
  slot: Slot;
  name: string;
  desc: string;
  price: number;
  pill: "cap-gold" | "cap-green" | "cap-navy" | "softgel" | "tablet";
  taken: boolean;
  concern?: string;
};
export type Friend = { id: number; name: string; tag: string; msg: string; done: number; total: number; last: string; color: string; cheered: boolean };
export type Machine = { id: number; name: string; addr: string; dist: string; stock: string; busy: string; x: number; y: number };

export const SLOTS: Slot[] = ["아침", "점심", "저녁"];

export const ROUTINE: RoutineItem[] = [
  { id: "b", slot: "아침", name: "비타민 B군 복합체", desc: "에너지 대사 · 피로 개선", price: 900, pill: "cap-gold", taken: false },
  { id: "pro", slot: "아침", name: "프로바이오틱스", desc: "장 건강 · 면역", price: 1200, pill: "cap-green", taken: false },
  { id: "omega", slot: "점심", name: "오메가3 rTG", desc: "혈행 · 눈 건강", price: 1100, pill: "softgel", taken: false },
  { id: "d", slot: "점심", name: "비타민 D 2000IU", desc: "뼈 건강 · 면역", price: 700, pill: "tablet", taken: false },
  { id: "mg", slot: "저녁", name: "마그네슘 350mg", desc: "수면 · 근육 이완", price: 800, pill: "cap-navy", taken: false },
];

export const CONCERNS: Record<string, Omit<RoutineItem, "id" | "slot" | "taken" | "concern">> = {
  "만성 피로": { name: "코엔자임 Q10", desc: "세포 에너지 생성", price: 1300, pill: "cap-gold" },
  "눈의 피로": { name: "루테인지아잔틴", desc: "눈 피로 · 황반 보호", price: 1000, pill: "softgel" },
  "에너지 부족": { name: "비타민 B12", desc: "신경 · 활력", price: 900, pill: "tablet" },
  "스트레스": { name: "L-테아닌 200mg", desc: "긴장 완화 · 집중", price: 1000, pill: "cap-green" },
};

export const FRIENDS: Friend[] = [
  { id: 1, name: "엄마", tag: "가족", msg: "오늘도 건강 챙기자~", done: 3, total: 3, last: "30분 전 섭취", color: "#19C158", cheered: false },
  { id: 2, name: "김철수", tag: "친구", msg: "야근이라 힘들다", done: 1, total: 3, last: "오전 9:00 섭취", color: "#64748B", cheered: false },
  { id: 3, name: "이영희", tag: "친구", msg: "깜빡했다 ㅠㅠ", done: 0, total: 2, last: "어제", color: "#7C83DB", cheered: false },
];

export const MACHINES: Machine[] = [
  { id: 1, name: "초록샐러드 강남점", addr: "서울 강남구 강남대로", dist: "150m", stock: "여유", busy: "한산", x: 25, y: 48 },
  { id: 2, name: "한끼식당 역삼점", addr: "서울 강남구 테헤란로", dist: "300m", stock: "여유", busy: "보통", x: 78, y: 40 },
  { id: 3, name: "선릉 공유오피스 라운지", addr: "서울 강남구 선릉로", dist: "450m", stock: "일부 품절", busy: "혼잡", x: 54, y: 68 },
  { id: 4, name: "역삼 24시 편의점", addr: "서울 강남구 논현로", dist: "600m", stock: "여유", busy: "한산", x: 88, y: 72 },
];

export const RESTAURANTS = [
  { name: "초록샐러드 강남점", type: "샐러드 · 포케", dist: "150m", score: 92, note: "단백질 35g 구성 가능" },
  { name: "따뜻한죽 역삼점", type: "한식", dist: "280m", score: 87, note: "나트륨 조절 메뉴 보유" },
  { name: "오늘초밥", type: "일식", dist: "410m", score: 84, note: "오메가3 풍부한 점심 메뉴" },
];

export const BADGES = [
  { id: "start", name: "밀접 시작", desc: "첫 영양제 섭취를 기록했습니다.", icon: "flag", color: "#3B82F6" },
  { id: "streak3", name: "3일 연속", desc: "3일 연속으로 챙겼습니다.", icon: "flame", color: "#F97316" },
  { id: "tag", name: "첫 태그", desc: "자판기에서 처음 수령했습니다.", icon: "nfc", color: "#0E9F47" },
  { id: "social", name: "응원 단장", desc: "친구 3명을 응원했습니다.", icon: "users", color: "#8B5CF6" },
  { id: "full", name: "영양 만렙", desc: "하루 루틴을 모두 채웠습니다.", icon: "medal", color: "#C8922A" },
] as const;
export type BadgeId = (typeof BADGES)[number]["id"];

export const GIFTS = [
  { name: "영양제 3회분 선물", desc: "가볍게 시작", price: 3000 },
  { name: "영양제 5회분 선물", desc: "베스트 초이스", price: 4500, save: "10% SAVE", best: true },
  { name: "영양제 10회분 선물", desc: "확실한 습관", price: 8000, save: "20% SAVE" },
];

export const PLACE_CATEGORIES = ["한식", "양식", "분식", "카페", "회사", "기타"];

export const won = (n: number) => n.toLocaleString("ko-KR");
