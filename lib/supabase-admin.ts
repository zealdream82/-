import "server-only";
import { createClient } from "@supabase/supabase-js";

// secret key 로 접속하는 서버 전용 클라이언트. 환경변수가 없으면 null 을 돌려줍니다.
export function supabaseAdmin() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
