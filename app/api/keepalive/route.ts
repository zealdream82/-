import { supabaseAdmin } from "@/lib/supabase-admin";

// Supabase 무료 플랜은 7일 동안 데이터베이스 요청이 없으면 프로젝트를 일시 중지합니다.
// Vercel Cron 이 하루 한 번 이 경로를 호출해 가벼운 조회를 보내 중지를 막습니다.
// 데이터는 읽기만 하고, 응답에는 어떤 데이터도 담지 않습니다.
export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = supabaseAdmin();
  if (!supabase) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const { error } = await supabase.from("app_events").select("id", { count: "exact", head: true });
  if (error) {
    console.error("keepalive 조회 실패:", error.code);
    return Response.json({ ok: false, error: "query_failed" }, { status: 502 });
  }
  return Response.json({ ok: true, at: new Date().toISOString() });
}
