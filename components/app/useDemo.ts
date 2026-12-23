"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { appAction } from "@/app/app/actions";
import type { AppAction, AppResult, AppState, Receipt } from "@/lib/app-state";
import { BADGES, CONCERNS, FRIENDS, ROUTINE, won, type Friend, type Machine, type RoutineItem } from "./data";

export type Tab = "home" | "map" | "social" | "my";
export type MyTab = "기록" | "내 정보" | "배지";
export type SheetName = "notice" | "gift" | "place" | "charge" | "manual" | "machine" | null;
export type VendStage = "queue" | "tagging" | "dispensing" | "done" | null;

const LEVELS = [
  { name: "Health Starter", from: 0, to: 1000 },
  { name: "Health Runner", from: 1000, to: 1500 },
  { name: "Health Master", from: 1500, to: 4000 },
];

// 앱 화면의 상태. 기록·포인트·잔액은 서버(lib/app-state.ts)가 DB 에 저장하고 계산한 값을 그대로 씁니다.
export function useDemo(initial: AppState) {
  const [data, setData] = useState(initial);
  const [tab, setTab] = useState<Tab>("home");
  const [myTab, setMyTab] = useState<MyTab>("기록");
  const [sheet, setSheet] = useState<SheetName>(null);
  const [machine, setMachine] = useState<Machine | null>(null);
  const [stage, setStage] = useState<VendStage>(null);
  const [receipt, setReceipt] = useState<Receipt>({ count: 0, sum: 0, points: 0 });
  const [pending, setPending] = useState(false);
  const waiting = useRef(0);
  const last = useRef<Promise<unknown>>(Promise.resolve());
  const badges = useRef(initial.badges);

  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const showToast = useCallback((message: string) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  // 누른 순서대로 하나씩 보냅니다. 저장에 실패하면 안내만 하고 화면은 그대로 둡니다.
  const run = async (action: AppAction, message?: string) => {
    const result: AppResult = await appAction(action).catch(() => ({ error: "연결이 불안정해요. 잠시 후 다시 시도해주세요" }));
    if ("error" in result) {
      if (action.type !== "refresh" && action.type !== "read_notices") showToast(result.error);
      return null;
    }
    const badge = BADGES.find((b) => result.state.badges.includes(b.id) && !badges.current.includes(b.id));
    badges.current = result.state.badges;
    setData(result.state);
    if (message) showToast(badge ? `배지 획득! ${badge.name}` : message);
    return result;
  };
  const send = (action: AppAction, message?: string) => {
    waiting.current++;
    setPending(true);
    const result = last.current.then(() => run(action, message));
    last.current = result.finally(() => {
      if (--waiting.current === 0) setPending(false);
    });
    return result;
  };
  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  });

  // 앱을 다시 열었을 때 날짜가 바뀌었을 수 있어 새로 불러옵니다.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") sendRef.current({ type: "refresh" });
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  const routine: RoutineItem[] = [
    ...ROUTINE,
    ...data.concerns.filter((name) => name in CONCERNS).map((name) => ({ id: name, slot: "점심" as const, taken: false, concern: name, ...CONCERNS[name] })),
  ].map((r) => ({ ...r, taken: data.taken.includes(r.id) }));
  const friends: Friend[] = FRIENDS.map((f) => ({ ...f, cheered: data.cheered.includes(f.id) }));

  const queue = routine.filter((r) => !r.taken);
  const queueSum = queue.reduce((sum, r) => sum + r.price, 0);
  const taken = routine.length - queue.length;
  const percent = Math.round((taken / routine.length) * 100);
  const levelIndex = Math.max(0, LEVELS.findLastIndex((l) => data.points >= l.from));
  const level = { number: levelIndex + 1, ...LEVELS[levelIndex] };

  const take = (item: RoutineItem) => {
    if (!item.taken) send({ type: "take", id: item.id }, `${item.name} 섭취 완료 +15P`);
  };

  const toggleConcern = (name: string) => {
    const on = !data.concerns.includes(name);
    send({ type: "concern", name, on }, on ? `${CONCERNS[name].name}을(를) 오늘 루틴에 추가했어요` : undefined);
  };

  const openVending = () => {
    if (!queue.length) return showToast("오늘 루틴을 모두 챙기셨어요");
    if (data.wallet < queueSum) {
      showToast("지갑 잔액이 부족해요");
      return setSheet("charge");
    }
    setSheet(null);
    setStage("queue");
  };

  const finishVending = async () => {
    const result = await send({ type: "vend" });
    if (!result) return setStage(null);
    if (result.receipt) setReceipt(result.receipt);
    setStage(result.receipt?.count ? "done" : null);
  };
  const finishRef = useRef(finishVending);
  useEffect(() => {
    finishRef.current = finishVending;
  });
  useEffect(() => {
    if (stage !== "tagging" && stage !== "dispensing") return;
    const timer = setTimeout(() => (stage === "tagging" ? setStage("dispensing") : finishRef.current()), stage === "tagging" ? 1700 : 2400);
    return () => clearTimeout(timer);
  }, [stage]);

  const closeSheet = () => {
    if (sheet === "notice" && data.notices.some((n) => n.unread)) send({ type: "read_notices" });
    setSheet(null);
  };

  return {
    ...data,
    tab, setTab, myTab, setMyTab, sheet, setSheet, closeSheet, machine, setMachine, stage, setStage, receipt,
    routine, friends, toast, showToast, pending, queue, queueSum, taken, percent, level,
    take, toggleConcern, openVending,
    cheer: (friend: Friend) =>
      send({ type: "cheer", id: friend.id }, friend.done < friend.total ? `${friend.name}님을 콕 찔렀어요` : `${friend.name}님을 칭찬했어요`),
    addManual: async (name: string) => {
      if (await send({ type: "manual", name }, `${name} 기록 완료 +15P`)) setSheet(null);
    },
    chooseGift: async (index: number) => {
      if (await send({ type: "gift", index }, "관심 상품으로 저장했어요. 결제는 되지 않았어요")) setSheet(null);
    },
    charge: async (amount: number) => {
      if (await send({ type: "charge", amount }, `체험용 잔액 ${won(amount)}원을 채웠어요`)) setSheet(null);
    },
  };
}

export type Demo = ReturnType<typeof useDemo>;
