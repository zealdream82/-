"use server";

import { redirect } from "next/navigation";
import { checkCredentials, endSession, isAdminConfigured, startSession } from "@/lib/admin-auth";

// 서버 인스턴스별 간단한 로그인 시도 제한
const MAX_FAILURES = 10;
const WINDOW_MS = 10 * 60 * 1000;
let failures = 0;
let windowStart = 0;

export async function login(_prev: string, form: FormData): Promise<string> {
  if (!isAdminConfigured()) return "관리자 비밀번호가 아직 설정되지 않았습니다. Vercel 환경변수 ADMIN_PASSWORD를 등록해주세요.";

  if (Date.now() - windowStart > WINDOW_MS) {
    windowStart = Date.now();
    failures = 0;
  }
  if (failures >= MAX_FAILURES) return "로그인 시도가 너무 많습니다. 10분 뒤 다시 시도해주세요.";

  if (!checkCredentials(String(form.get("username") ?? ""), String(form.get("password") ?? ""))) {
    failures++;
    await new Promise((resolve) => setTimeout(resolve, 800));
    return "아이디 또는 비밀번호가 올바르지 않습니다.";
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}
