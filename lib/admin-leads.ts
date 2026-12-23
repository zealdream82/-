import "server-only";
import { BADGES, won } from "@/components/app/data";
import { supabaseAdmin } from "./supabase-admin";

export const ROW_LIMIT = 1000;

export const SECTIONS: { table: string; title: string; dateLabel?: string; columns: string[][] }[] = [
  {
    table: "registrations",
    title: "출시 알림 신청",
    columns: [["name", "이름"], ["location", "생활 지역"], ["contact", "연락처"]],
  },
  {
    table: "restaurant_recommendations",
    title: "식당 추천",
    columns: [["restaurant_name", "식당명"], ["restaurant_location", "위치"], ["contact", "연락처"], ["category", "분류"], ["reason", "추천 이유"]],
  },
  {
    table: "partner_inquiries",
    title: "입점 문의",
    columns: [["business_name", "상호명"], ["business_type", "업종"], ["location", "위치"], ["contact", "연락처"]],
  },
  {
    table: "app_user_summary",
    title: "앱 사용자",
    dateLabel: "첫 이용",
    columns: [["user", "사용자"], ["points", "포인트"], ["wallet", "체험 잔액"], ["intakes", "섭취 기록"], ["concerns", "컨디션 고민"], ["badges", "배지"], ["last_active_at", "최근 이용"]],
  },
  {
    table: "app_events",
    title: "앱 이용 기록",
    dateLabel: "일시",
    columns: [["user", "사용자"], ["type", "기능"], ["item", "내용"], ["amount", "잔액 변동"], ["points", "포인트"]],
  },
];

const EVENT_LABELS: Record<string, string> = {
  join: "첫 이용",
  take: "루틴 섭취",
  manual: "수동 기록",
  vending: "자판기 수령",
  charge: "지갑 충전",
  concern_on: "컨디션 선택",
  concern_off: "컨디션 해제",
  cheer: "친구 응원",
  gift: "선물 관심",
  badge: "배지 획득",
};
const badgeName = (id: string) => BADGES.find((b) => b.id === id)?.name ?? id;
const signed = (n: number, unit: string) => (n ? `${n > 0 ? "+" : ""}${won(n)}${unit}` : null);
const formatTime = (iso: string) =>
  new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" }).format(new Date(iso));

// 앱 데이터는 숫자·배열·코드값이라 표에 바로 보여줄 글자로 바꿉니다. 사용자는 id 앞 8자리로 구분합니다.
function toRow(table: string, row: any): LeadRow {
  const { id, created_at } = row;
  if (table === "app_user_summary") {
    return {
      id,
      created_at,
      user: id.slice(0, 8),
      points: `${won(row.points)}P`,
      wallet: `${won(row.wallet)}원`,
      intakes: `${won(row.intakes)}건`,
      concerns: row.concerns.join(", "),
      badges: row.badges.map(badgeName).join(", "),
      last_active_at: formatTime(row.last_active_at),
    };
  }
  if (table === "app_events") {
    return {
      id,
      created_at,
      user: row.user_id.slice(0, 8),
      type: EVENT_LABELS[row.type] ?? row.type,
      item: row.type === "badge" ? badgeName(row.item) : row.item,
      amount: signed(row.amount, "원"),
      points: signed(row.points, "P"),
    };
  }
  return row;
}

export type LeadRow = Record<string, string | null> & { id: string; created_at: string };
export type LeadSection = (typeof SECTIONS)[number] & { total: number; rows: LeadRow[] };

export async function loadLeads(): Promise<{ sections: LeadSection[] } | { error: string }> {
  const supabase = supabaseAdmin();
  if (!supabase) return { error: "Supabase가 아직 연결되지 않았습니다. Vercel 환경변수 SUPABASE_URL과 SUPABASE_SECRET_KEY를 등록해주세요." };

  const results = await Promise.all(
    SECTIONS.map((s) =>
      supabase.from(s.table).select("*", { count: "exact" }).order("created_at", { ascending: false }).limit(ROW_LIMIT),
    ),
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) {
    console.error("관리자 조회 실패:", failed.error.code);
    return { error: "신청 내역을 불러오지 못했습니다. Supabase 테이블과 키 설정을 확인해주세요." };
  }
  return { sections: SECTIONS.map((s, i) => ({ ...s, total: results[i].count ?? 0, rows: results[i].data!.map((row) => toRow(s.table, row)) })) };
}
