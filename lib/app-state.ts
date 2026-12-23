import "server-only";
import { cookies } from "next/headers";
import { BADGES, CONCERNS, FRIENDS, GIFTS, ROUTINE, won, type BadgeId } from "@/components/app/data";
import { supabaseAdmin } from "./supabase-admin";

const COOKIE = "mj_app";
const COOKIE_SECONDS = 60 * 60 * 24 * 400;
const DAY = 24 * 60 * 60 * 1000;
const EVENT_LIMIT = 1000;
const DAILY_LIMIT = 200;
const WELCOME = { type: "join", item: "체험 시작 축하", amount: 48800, points: 1000 };
const CHARGES = [10000, 30000, 50000, 100000];
const INTAKES = ["take", "manual", "vending"];

type NewEvent = { type: string; item: string; amount?: number; points?: number; dedupe_key?: string };
type Event = { id: string; type: string; item: string; amount: number; points: number; dedupe_key: string | null; created_at: string };
type Summary = { concerns: string[]; notices_read_at: string | null; points: number; wallet: number; badges: BadgeId[] };

export type AppState = {
  points: number;
  wallet: number;
  concerns: string[];
  taken: string[];
  cheered: number[];
  badges: BadgeId[];
  streak: number;
  // 오늘을 마지막으로 하는 최근 30일의 섭취 여부
  days: boolean[];
  timeline: { id: string; source: string; detail: string; time: string; points: number }[];
  pointLog: { id: string; label: string; date: string; points: number }[];
  notices: { id: string; title: string; body: string; time: string; unread: boolean }[];
};
export type AppAction =
  | { type: "refresh" | "vend" | "read_notices" }
  | { type: "take"; id: string }
  | { type: "manual"; name: string }
  | { type: "charge"; amount: number }
  | { type: "concern"; name: string; on: boolean }
  | { type: "cheer"; id: number }
  | { type: "gift"; index: number };
export type Receipt = { count: number; sum: number; points: number };
export type AppResult = { state: AppState; receipt?: Receipt } | { error: string };

function db() {
  const client = supabaseAdmin();
  if (!client) throw new Error("Supabase 환경변수가 설정되지 않았습니다.");
  return client;
}

function check(label: string, error: { code: string } | null) {
  if (error) throw new Error(`${label} 실패: ${error.code}`);
}

const dayOf = (time: number | string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date(time));
const dateLabel = (iso: string) =>
  dayOf(iso) === dayOf(Date.now()) ? "오늘" : new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", timeZone: "Asia/Seoul" }).format(new Date(iso));
const timeLabel = (iso: string) =>
  `${dateLabel(iso)} ${new Intl.DateTimeFormat("ko-KR", { timeStyle: "short", timeZone: "Asia/Seoul" }).format(new Date(iso))}`;

const routineOf = (concerns: string[]) => [
  ...ROUTINE,
  ...concerns.filter((name) => Object.hasOwn(CONCERNS, name)).map((name) => ({ id: name, ...CONCERNS[name] })),
];

function buildState(user: Summary, events: Event[]): AppState {
  const today = dayOf(Date.now());
  const todays = events.filter((e) => dayOf(e.created_at) === today);
  const idsOf = (prefix: string) => todays.filter((e) => e.dedupe_key?.startsWith(prefix)).map((e) => e.dedupe_key!.split(":")[2]);
  const taken = idsOf("intake:");

  const intakes = events.filter((e) => INTAKES.includes(e.type));
  const activeDays = new Set(intakes.map((e) => dayOf(e.created_at)));
  // 오늘 아직 안 챙겼어도 어제까지의 연속 기록은 유지합니다.
  let streak = 0;
  for (let i = activeDays.has(today) ? 0 : 1; activeDays.has(dayOf(Date.now() - i * DAY)); i++) streak++;

  // 자판기 수령은 영양제별로 저장되므로 같은 시각의 기록을 한 줄로 묶습니다.
  const packs = new Map<string, Event[]>();
  for (const e of events) if (e.type === "vending") packs.set(e.created_at, [...(packs.get(e.created_at) ?? []), e]);
  const sum = (list: Event[], key: "amount" | "points") => list.reduce((total, e) => total + e[key], 0);
  const grouped = events.flatMap((e) => {
    if (e.type !== "vending") return [{ ...e, count: 1 }];
    const pack = packs.get(e.created_at)!;
    return pack[0] === e ? [{ ...e, count: pack.length, amount: sum(pack, "amount"), points: sum(pack, "points") }] : [];
  });

  const unread = (iso: string) => !user.notices_read_at || Date.parse(iso) > Date.parse(user.notices_read_at);
  const badgeName = (id: string) => BADGES.find((b) => b.id === id)?.name ?? id;
  const notices = grouped
    .filter((e) => e.type === "vending" || e.type === "badge")
    .slice(0, 20)
    .map((e) => ({
      id: e.id,
      title: e.type === "vending" ? "조제 완료" : "배지 획득",
      body:
        e.type === "vending"
          ? `${e.count}정 수령 · ${won(-e.amount)}원 차감 · +${e.points}P`
          : `${badgeName(e.item)} 배지를 얻었어요.${e.points ? ` +${e.points}P가 적립됐어요.` : ""}`,
      time: timeLabel(e.created_at),
      unread: unread(e.created_at),
    }));
  if (routineOf(user.concerns).some((r) => !taken.includes(r.id))) {
    const readToday = !!user.notices_read_at && dayOf(user.notices_read_at) === today;
    notices.unshift({ id: "reminder", title: "복용 리마인더", body: "오늘 챙길 영양제가 남아 있어요.", time: "오늘", unread: !readToday });
  }

  const POINT_LABELS: Record<string, string> = { join: "체험 시작 축하", take: "루틴 섭취", manual: "수동 섭취 기록", vending: "자판기 수령", badge: "3일 연속 보너스" };
  return {
    points: user.points,
    wallet: user.wallet,
    concerns: user.concerns,
    taken,
    cheered: idsOf("cheer:").map(Number),
    badges: user.badges,
    streak,
    days: Array.from({ length: 30 }, (_, i) => activeDays.has(dayOf(Date.now() - (29 - i) * DAY))),
    timeline: grouped
      .filter((e) => INTAKES.includes(e.type))
      .slice(0, 30)
      .map((e) => ({
        id: e.id,
        source: e.type === "vending" ? "밀접 스마트 자판기" : "수동 기록",
        detail: e.type === "vending" ? `맞춤 조제 팩 · ${e.count}정` : e.item,
        time: timeLabel(e.created_at),
        points: e.points,
      })),
    pointLog: grouped
      .filter((e) => e.points > 0)
      .slice(0, 6)
      .map((e) => ({ id: e.id, label: POINT_LABELS[e.type] ?? e.item, date: dateLabel(e.created_at), points: e.points })),
    notices,
  };
}

// 아직 아무것도 하지 않은 방문자의 화면. 첫 동작을 할 때 비로소 DB 에 사용자를 만듭니다.
export function emptyState(): AppState {
  const join: Event = { id: "join", dedupe_key: "join", created_at: new Date().toISOString(), ...WELCOME };
  return buildState({ concerns: [], notices_read_at: null, points: WELCOME.points, wallet: WELCOME.amount, badges: [] }, [join]);
}

async function readUser(id: string) {
  const [user, events] = await Promise.all([
    db().from("app_user_summary").select("concerns,notices_read_at,points,wallet,badges").eq("id", id).maybeSingle(),
    db().from("app_events").select("id,type,item,amount,points,dedupe_key,created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(EVENT_LIMIT),
  ]);
  check("앱 사용자 조회", user.error);
  check("앱 기록 조회", events.error);
  return user.data ? { user: user.data as Summary, events: events.data as Event[] } : null;
}

async function currentId() {
  const id = (await cookies()).get(COOKIE)?.value ?? "";
  return /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id) ? id : null;
}

export async function loadAppState(): Promise<AppState> {
  const id = await currentId();
  const data = id && (await readUser(id));
  return data ? buildState(data.user, data.events) : emptyState();
}

// 이미 있는 dedupe_key 는 건너뛰고, 실제로 추가된 기록만 돌려줍니다.
async function addEvents(userId: string, events: NewEvent[]) {
  const rows = events.map((e) => ({ user_id: userId, type: e.type, item: e.item, amount: e.amount ?? 0, points: e.points ?? 0, dedupe_key: e.dedupe_key ?? null }));
  const { data, error } = await db()
    .from("app_events")
    .upsert(rows, { onConflict: "user_id,dedupe_key", ignoreDuplicates: true })
    .select("amount,points");
  check("앱 기록 저장", error);
  return data as { amount: number; points: number }[];
}

async function updateUser(id: string, values: { concerns?: string[]; notices_read_at?: string }) {
  const { error } = await db().from("app_users").update(values).eq("id", id);
  check("앱 사용자 수정", error);
}

async function createUser() {
  const { data, error } = await db().from("app_users").insert({}).select("id").single();
  check("앱 사용자 생성", error);
  const id = data!.id as string;
  await addEvents(id, [{ ...WELCOME, dedupe_key: "join" }]);
  (await cookies()).set(COOKIE, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/app",
    maxAge: COOKIE_SECONDS,
  });
  return id;
}

// 금액과 포인트는 화면에서 받지 않고 여기서 정합니다. 잘못된 요청이면 null.
function toEvents(action: AppAction, state: AppState): NewEvent[] | null {
  const today = dayOf(Date.now());
  const routine = routineOf(state.concerns);
  switch (action.type) {
    case "take": {
      const item = routine.find((r) => r.id === action.id);
      return item ? [{ type: "take", item: item.name, points: 15, dedupe_key: `intake:${today}:${item.id}` }] : null;
    }
    case "vend":
      return routine
        .filter((r) => !state.taken.includes(r.id))
        .map((r) => ({ type: "vending", item: r.name, amount: -r.price, points: 25, dedupe_key: `intake:${today}:${r.id}` }));
    case "manual": {
      const name = typeof action.name === "string" ? action.name.trim() : "";
      return name && name.length <= 40 ? [{ type: "manual", item: name, points: 15 }] : null;
    }
    case "charge":
      return CHARGES.includes(action.amount) ? [{ type: "charge", item: "체험용 충전", amount: action.amount }] : null;
    case "concern":
      if (typeof action.name !== "string" || !Object.hasOwn(CONCERNS, action.name)) return null;
      return state.concerns.includes(action.name) === !!action.on ? [] : [{ type: action.on ? "concern_on" : "concern_off", item: action.name }];
    case "cheer": {
      const friend = FRIENDS.find((f) => f.id === action.id);
      return friend ? [{ type: "cheer", item: friend.name, dedupe_key: `cheer:${today}:${friend.id}` }] : null;
    }
    case "gift": {
      const gift = GIFTS.find((_, i) => i === action.index);
      return gift ? [{ type: "gift", item: gift.name }] : null;
    }
    default:
      return null;
  }
}

function earnedBadges(state: AppState, vended: boolean): BadgeId[] {
  const earned: Record<BadgeId, boolean> = {
    start: state.days[29],
    streak3: state.streak >= 3,
    tag: vended,
    social: FRIENDS.every((f) => state.cheered.includes(f.id)),
    full: routineOf(state.concerns).every((r) => state.taken.includes(r.id)),
  };
  return BADGES.map((b) => b.id).filter((id) => earned[id] && !state.badges.includes(id));
}

export async function runAppAction(action: AppAction): Promise<AppResult> {
  if (typeof action !== "object" || action === null) return { error: "잘못된 요청이에요" };
  if (action.type === "refresh") return { state: await loadAppState() };

  let id = await currentId();
  let data = id && (await readUser(id));
  if (action.type === "read_notices") {
    if (id && data) await updateUser(id, { notices_read_at: new Date().toISOString() });
    return { state: await loadAppState() };
  }

  const state = data ? buildState(data.user, data.events) : emptyState();
  const events = toEvents(action, state);
  if (!events) return { error: "잘못된 요청이에요" };
  if (action.type === "vend" && events.reduce((total, e) => total - (e.amount ?? 0), 0) > state.wallet) return { error: "지갑 잔액이 부족해요" };
  if (data && data.events.filter((e) => dayOf(e.created_at) === dayOf(Date.now())).length >= DAILY_LIMIT) return { error: "오늘은 더 기록할 수 없어요. 내일 다시 이용해주세요" };
  if (!events.length) return { state };

  if (!id || !data) id = await createUser();
  if (action.type === "concern") {
    const rest = state.concerns.filter((name) => name !== action.name);
    await updateUser(id, { concerns: action.on ? [...rest, action.name] : rest });
  }
  const added = await addEvents(id, events);

  data = (await readUser(id))!;
  let next = buildState(data.user, data.events);
  const badges = earnedBadges(next, action.type === "vend" && added.length > 0);
  if (badges.length) {
    await addEvents(id, badges.map((badge) => ({ type: "badge", item: badge, points: badge === "streak3" ? 200 : 0, dedupe_key: `badge:${badge}` })));
    data = (await readUser(id))!;
    next = buildState(data.user, data.events);
  }
  if (action.type !== "vend") return { state: next };
  return {
    state: next,
    receipt: { count: added.length, sum: added.reduce((total, e) => total - e.amount, 0), points: added.reduce((total, e) => total + e.points, 0) },
  };
}
