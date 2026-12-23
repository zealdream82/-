import "server-only";
import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { cache } from "react";
import { supabaseAdmin } from "./supabase-admin";

const COOKIE = "mj_admin";
const SESSION_SECONDS = 60 * 60 * 12;
const scryptAsync = promisify(scrypt) as (password: string, salt: Buffer, length: number) => Promise<Buffer>;

export type Admin = { id: string; username: string };
type AdminRecord = Admin & { password_hash: string };

// 비밀번호 입력란에서는 한글 입력기가 꺼지는 경우가 많아,
// 한글 자모로 정한 비밀번호와 같은 자리의 영문 키를 같은 값으로 봅니다.
const JAMO = "ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡㅃㅉㄸㄲㅆㅒㅖ";
const KEYS = "qwertyuiopasdfghjklzxcvbnmQWERTOP";
const toKeys = (s: string) => [...s].map((c) => (JAMO.includes(c) ? KEYS[JAMO.indexOf(c)] : c)).join("");

const sha256 = (s: string) => createHash("sha256").update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(sha256(a), sha256(b));

// 저장 형식: "salt.hash" (hex)
export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(toKeys(password), salt, 64);
  return salt.toString("hex") + "." + hash.toString("hex");
}

async function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(".");
  const actual = await scryptAsync(toKeys(password), Buffer.from(salt, "hex"), 64);
  return timingSafeEqual(actual, Buffer.from(hash, "hex"));
}

// 없는 아이디도 응답 시간이 비슷하도록 비교에 쓰는 값
const DUMMY_HASH = "00".repeat(16) + "." + "00".repeat(64);

function db() {
  const client = supabaseAdmin();
  if (!client) throw new Error("Supabase 환경변수가 설정되지 않았습니다.");
  return client;
}

async function findAdmin(column: "id" | "username", value: string): Promise<AdminRecord | null> {
  const { data, error } = await db().from("admin_users").select("id,username,password_hash").eq(column, value).maybeSingle();
  if (error) throw new Error("admin_users 조회 실패: " + error.code);
  return data;
}

// 계정이 하나도 없을 때만, 환경변수의 초기 비밀번호로 첫 계정을 만듭니다.
async function createFirstAdmin(username: string, password: string): Promise<AdminRecord | null> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !same(username, process.env.ADMIN_USERNAME || "admin") || !same(toKeys(password), toKeys(expected))) return null;

  const existing = await db().from("admin_users").select("id").limit(1);
  if (existing.error) throw new Error("admin_users 조회 실패: " + existing.error.code);
  if (existing.data.length) return null;

  const { data, error } = await db()
    .from("admin_users")
    .insert({ username, password_hash: await hashPassword(password) })
    .select("id,username,password_hash")
    .single();
  if (error) throw new Error("첫 관리자 생성 실패: " + error.code);
  return data;
}

export async function authenticate(username: string, password: string) {
  const admin = await findAdmin("username", username);
  const ok = await verifyPassword(password, admin?.password_hash ?? DUMMY_HASH);
  if (admin) return ok ? admin : null;
  return createFirstAdmin(username, password);
}

// 서명에 비밀번호 해시를 포함해, 비밀번호 변경이나 계정 삭제 시 기존 로그인이 바로 풀립니다.
function sign(admin: AdminRecord, expires: string) {
  const key = createHmac("sha256", process.env.SUPABASE_SECRET_KEY!).update(admin.password_hash).digest();
  return createHmac("sha256", key).update(admin.id + "." + expires).digest("hex");
}

export async function startSession(admin: AdminRecord) {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, [admin.id, expires, sign(admin, expires)].join("."), {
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

export const getAdmin = cache(async (): Promise<Admin | null> => {
  const [id, expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!signature || !/^[0-9a-f-]{36}$/.test(id) || !(Number(expires) > Date.now())) return null;
  const admin = await findAdmin("id", id);
  if (!admin || !same(signature, sign(admin, expires))) return null;
  return { id: admin.id, username: admin.username };
});
