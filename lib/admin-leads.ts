import "server-only";
import { createClient } from "@supabase/supabase-js";

export const ROW_LIMIT = 1000;

export const SECTIONS = [
  {
    table: "registrations",
    title: "출시 알림 신청",
    columns: [["name", "이름"], ["location", "생활 지역"], ["contact", "연락처"]],
  },
  {
    table: "restaurant_recommendations",
    title: "식당 추천",
    columns: [["restaurant_name", "식당명"], ["restaurant_location", "위치"], ["contact", "연락처"]],
  },
  {
    table: "partner_inquiries",
    title: "입점 문의",
    columns: [["business_name", "상호명"], ["business_type", "업종"], ["location", "위치"], ["contact", "연락처"]],
  },
];

export type LeadRow = Record<string, string>;
export type LeadSection = (typeof SECTIONS)[number] & { total: number; rows: LeadRow[] };

export async function loadLeads(): Promise<{ sections: LeadSection[] } | { error: string }> {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return { error: "Supabase가 아직 연결되지 않았습니다. Vercel 환경변수 SUPABASE_URL과 SUPABASE_SECRET_KEY를 등록해주세요." };

  const supabase = createClient(url, key, { auth: { persistSession: false } });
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
  return { sections: SECTIONS.map((s, i) => ({ ...s, total: results[i].count ?? 0, rows: results[i].data as LeadRow[] })) };
}
