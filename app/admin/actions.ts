"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { authenticate, endSession, getAdmin, startSession } from "@/lib/admin-auth";
import { addAdmin, removeAdmin, updatePassword } from "@/lib/admin-users";

export type FormState = { ok?: string; error?: string };

// 서버 인스턴스별 간단한 로그인 시도 제한
const MAX_FAILURES = 10;
const WINDOW_MS = 10 * 60 * 1000;
let failures = 0;
let windowStart = 0;

const EXPIRED = { error: "로그인이 만료됐습니다. 새로고침 후 다시 로그인해주세요." };
const field = (form: FormData, name: string) => String(form.get(name) ?? "");
const usernameOf = (form: FormData) => field(form, "username").trim().toLowerCase();

function checkNewPassword(form: FormData) {
  const password = field(form, "new_password");
  if (password.length < 8 || password.length > 100) return "비밀번호는 8자 이상이어야 합니다.";
  if (password !== field(form, "confirm_password")) return "비밀번호 확인이 일치하지 않습니다.";
  return null;
}

export async function login(_prev: string, form: FormData): Promise<string> {
  if (Date.now() - windowStart > WINDOW_MS) {
    windowStart = Date.now();
    failures = 0;
  }
  if (failures >= MAX_FAILURES) return "로그인 시도가 너무 많습니다. 10분 뒤 다시 시도해주세요.";

  let admin;
  try {
    admin = await authenticate(usernameOf(form), field(form, "password"));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return "계정 정보를 확인하지 못했습니다. Supabase 연결 설정을 확인해주세요.";
  }
  if (!admin) {
    failures++;
    await new Promise((resolve) => setTimeout(resolve, 800));
    return "아이디 또는 비밀번호가 올바르지 않습니다.";
  }
  await startSession(admin);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

export async function createAccount(_prev: FormState, form: FormData): Promise<FormState> {
  if (!(await getAdmin())) return EXPIRED;
  const username = usernameOf(form);
  if (!/^[a-z0-9_.-]{3,30}$/.test(username)) return { error: "아이디는 영문, 숫자, _ . - 로 3~30자여야 합니다." };
  const error = checkNewPassword(form) ?? (await addAdmin(username, field(form, "new_password")));
  if (error) return { error };
  revalidatePath("/admin");
  return { ok: username + " 계정을 추가했습니다." };
}

export async function deleteAccount(_prev: FormState, form: FormData): Promise<FormState> {
  const me = await getAdmin();
  if (!me) return EXPIRED;
  const id = field(form, "id");
  if (id === me.id) return { error: "로그인 중인 계정은 삭제할 수 없습니다." };
  if (!/^[0-9a-f-]{36}$/.test(id) || !(await removeAdmin(id))) return { error: "계정을 삭제하지 못했습니다." };
  revalidatePath("/admin");
  return { ok: "계정을 삭제했습니다." };
}

export async function changePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const me = await getAdmin();
  if (!me) return EXPIRED;
  if (!(await authenticate(me.username, field(form, "current_password")))) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { error: "현재 비밀번호가 올바르지 않습니다." };
  }
  const error = checkNewPassword(form);
  if (error) return { error };
  const password = field(form, "new_password");
  if (!(await updatePassword(me.id, password))) return { error: "비밀번호를 변경하지 못했습니다." };
  // 비밀번호가 바뀌면 모든 로그인이 풀리므로, 지금 브라우저만 다시 로그인시킵니다.
  const updated = await authenticate(me.username, password);
  if (updated) await startSession(updated);
  return { ok: "비밀번호를 변경했습니다. 다른 기기의 로그인은 풀립니다." };
}
