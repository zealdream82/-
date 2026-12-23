import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "mj_admin";
const SESSION_SECONDS = 60 * 60 * 12;

// 비밀번호 입력란에서는 한글 입력기가 꺼지는 경우가 많아,
// 한글 자모로 정한 비밀번호와 같은 자리의 영문 키를 같은 값으로 봅니다.
const JAMO = "ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡㅃㅉㄸㄲㅆㅒㅖ";
const KEYS = "qwertyuiopasdfghjklzxcvbnmQWERTOP";
const toKeys = (s: string) => [...s].map((c) => (JAMO.includes(c) ? KEYS[JAMO.indexOf(c)] : c)).join("");

const sha256 = (s: string) => createHash("sha256").update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(sha256(a), sha256(b));

export const isAdminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

export function checkCredentials(username: string, password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const userOk = same(username, process.env.ADMIN_USERNAME || "admin");
  const passwordOk = same(toKeys(password), toKeys(expected));
  return userOk && passwordOk;
}

// 비밀번호나 Supabase 키를 바꾸면 기존 로그인은 모두 풀립니다.
function sign(expires: string) {
  const key = createHmac("sha256", process.env.SUPABASE_SECRET_KEY || "unset").update(process.env.ADMIN_PASSWORD!).digest();
  return createHmac("sha256", key).update(expires).digest("hex");
}

export async function startSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value || !isAdminConfigured()) return false;
  const [expires, signature] = value.split(".");
  return Boolean(signature) && same(signature, sign(expires)) && Number(expires) > Date.now();
}
