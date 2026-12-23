import "server-only";
import { hashPassword } from "./admin-auth";
import { supabaseAdmin } from "./supabase-admin";

export type AdminAccount = { id: string; username: string; created_at: string };

export async function listAdmins(): Promise<AdminAccount[] | null> {
  const { data, error } = await supabaseAdmin()!.from("admin_users").select("id,username,created_at").order("created_at");
  if (error) console.error("관리자 목록 조회 실패:", error.code);
  return data;
}

export async function addAdmin(username: string, password: string) {
  const { error } = await supabaseAdmin()!
    .from("admin_users")
    .insert({ username, password_hash: await hashPassword(password) });
  if (error?.code === "23505") return "이미 있는 아이디입니다.";
  if (error) console.error("관리자 추가 실패:", error.code);
  return error ? "계정을 추가하지 못했습니다. 잠시 후 다시 시도해주세요." : null;
}

export async function removeAdmin(id: string) {
  const { error } = await supabaseAdmin()!.from("admin_users").delete().eq("id", id);
  if (error) console.error("관리자 삭제 실패:", error.code);
  return !error;
}

export async function updatePassword(id: string, password: string) {
  const { error } = await supabaseAdmin()!
    .from("admin_users")
    .update({ password_hash: await hashPassword(password) })
    .eq("id", id);
  if (error) console.error("비밀번호 변경 실패:", error.code);
  return !error;
}
