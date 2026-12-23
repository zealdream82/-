"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BADGES, CONCERNS, FRIENDS, ROUTINE, won, type BadgeId, type Friend, type Machine, type RoutineItem } from "./data";

export type Tab = "home" | "map" | "social" | "my";
export type MyTab = "기록" | "내 정보" | "배지";
export type SheetName = "notice" | "gift" | "place" | "charge" | "manual" | "machine" | null;
export type VendStage = "queue" | "tagging" | "dispensing" | "done" | null;

type Entry = { id: number; source: string; detail: string; time: string; points: number };
type Notice = { id: number; title: string; body: string; time: string; unread: boolean };

const LEVELS = [
  { name: "Health Starter", from: 0, to: 1000 },
  { name: "Health Runner", from: 1000, to: 1500 },
  { name: "Health Master", from: 1500, to: 4000 },
];

let nextId = 100;

// 체험 화면의 상태. 서버에 저장하지 않으며 앱을 다시 열면 처음 상태로 돌아갑니다.
export function useDemo() {
  const [tab, setTab] = useState<Tab>("home");
  const [myTab, setMyTab] = useState<MyTab>("기록");
  const [sheet, setSheet] = useState<SheetName>(null);
  const [machine, setMachine] = useState<Machine | null>(null);
  const [stage, setStage] = useState<VendStage>(null);
  const [receipt, setReceipt] = useState({ count: 0, sum: 0, points: 0 });

  const [points, setPoints] = useState(1250);
  const [wallet, setWallet] = useState(48800);
  const [routine, setRoutine] = useState<RoutineItem[]>(ROUTINE);
  const [friends, setFriends] = useState<Friend[]>(FRIENDS);
  const [badges, setBadges] = useState<BadgeId[]>(["start", "streak3"]);
  const [timeline, setTimeline] = useState<Entry[]>([
    { id: 1, source: "밀접 스마트 자판기", detail: "점심 루틴 팩 · 2정", time: "어제 오후 12:27", points: 50 },
    { id: 2, source: "수동 기록", detail: "유산균 (집 보관분)", time: "어제 오전 8:10", points: 15 },
  ]);
  const [pointLog, setPointLog] = useState([
    { id: 1, label: "3일 연속 보너스", date: "어제", points: 200 },
    { id: 2, label: "아침 루틴 섭취", date: "2일 전", points: 50 },
    { id: 3, label: "회원가입 축하", date: "3일 전", points: 1000 },
  ]);
  const [notices, setNotices] = useState<Notice[]>([
    { id: 1, title: "복용 리마인더", body: "오늘 루틴을 아직 챙기지 않으셨어요.", time: "20분 전", unread: true },
    { id: 2, title: "연속 기록 보너스", body: "3일 연속 달성! +200P가 적립됐어요.", time: "어제", unread: false },
  ]);

  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const showToast = useCallback((message: string) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const queue = routine.filter((r) => !r.taken);
  const queueSum = queue.reduce((sum, r) => sum + r.price, 0);
  const taken = routine.length - queue.length;
  const percent = Math.round((taken / routine.length) * 100);
  const levelIndex = Math.max(0, LEVELS.findLastIndex((l) => points >= l.from));
  const level = { number: levelIndex + 1, ...LEVELS[levelIndex] };

  const unlock = (id: BadgeId) => {
    if (badges.includes(id)) return;
    setBadges((b) => [...b, id]);
    showToast(`배지 획득! ${BADGES.find((b) => b.id === id)!.name}`);
  };
  const earn = (label: string, amount: number) => {
    setPoints((p) => p + amount);
    setPointLog((log) => [{ id: nextId++, label, date: "오늘", points: amount }, ...log]);
  };
  const record = (source: string, detail: string, amount: number) => {
    earn(source === "수동 기록" ? "수동 섭취 기록" : "자판기 수령", amount);
    setTimeline((t) => [{ id: nextId++, source, detail, time: "방금 전", points: amount }, ...t]);
  };
  const notify = (title: string, body: string) =>
    setNotices((n) => [{ id: nextId++, title, body, time: "방금 전", unread: true }, ...n]);

  const take = (item: RoutineItem) => {
    if (item.taken) return;
    setRoutine((list) => list.map((r) => (r.id === item.id ? { ...r, taken: true } : r)));
    record("수동 기록", item.name, 15);
    showToast(`${item.name} 섭취 완료 +15P`);
    if (queue.length === 1) unlock("full");
  };

  const toggleConcern = (name: string) => {
    if (routine.some((r) => r.concern === name)) {
      setRoutine((list) => list.filter((r) => r.concern !== name));
      return;
    }
    setRoutine((list) => [...list, { id: name, slot: "점심", taken: false, concern: name, ...CONCERNS[name] }]);
    showToast(`${CONCERNS[name].name}을(를) 오늘 루틴에 추가했어요`);
  };

  const openVending = () => {
    if (!queue.length) return showToast("오늘 루틴을 모두 챙기셨어요");
    if (wallet < queueSum) {
      showToast("지갑 잔액이 부족해요");
      return setSheet("charge");
    }
    setSheet(null);
    setStage("queue");
  };

  const finishVending = () => {
    const result = { count: queue.length, sum: queueSum, points: queue.length * 25 };
    setReceipt(result);
    setWallet((w) => w - result.sum);
    setRoutine((list) => list.map((r) => ({ ...r, taken: true })));
    record("밀접 스마트 자판기", `맞춤 조제 팩 · ${result.count}정`, result.points);
    notify("조제 완료", `${result.count}정 수령 · ${won(result.sum)}원 차감 · +${result.points}P`);
    setBadges((b) => [...new Set<BadgeId>([...b, "tag", "full"])]);
    setStage("done");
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

  const cheer = (friend: Friend) => {
    const next = friends.map((f) => (f.id === friend.id ? { ...f, cheered: true } : f));
    setFriends(next);
    showToast(friend.done < friend.total ? `${friend.name}님을 콕 찔렀어요` : `${friend.name}님을 칭찬했어요`);
    if (next.every((f) => f.cheered)) unlock("social");
  };

  const closeSheet = () => {
    if (sheet === "notice") setNotices((n) => n.map((x) => ({ ...x, unread: false })));
    setSheet(null);
  };

  return {
    tab, setTab, myTab, setMyTab, sheet, setSheet, closeSheet, machine, setMachine, stage, setStage, receipt,
    points, wallet, routine, friends, badges, timeline, pointLog, notices, toast, showToast,
    queue, queueSum, taken, percent, level, streak: 3,
    take, toggleConcern, openVending, cheer, record,
    charge: (amount: number) => {
      setWallet((w) => w + amount);
      setSheet(null);
      showToast(`체험용 잔액 ${won(amount)}원을 채웠어요`);
    },
  };
}

export type Demo = ReturnType<typeof useDemo>;
