import { createClient } from "@supabase/supabase-js";
import { parseLead } from "@/lib/leads";

export async function POST(request: Request) {
  const lead = parseLead(await request.json().catch(() => null));
  if (!lead) return Response.json({ error: "invalid_input" }, { status: 400 });

  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("Supabase 환경변수가 설정되지 않았습니다.");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from(lead.table).insert(lead.row);
  if (error) {
    // 개인정보가 로그에 남지 않도록 오류 코드만 기록합니다.
    console.error("Supabase insert 실패:", lead.table, error.code);
    return Response.json({ error: "save_failed" }, { status: 502 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
