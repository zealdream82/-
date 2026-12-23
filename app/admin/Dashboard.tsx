"use client";

import { useState } from "react";
import type { LeadSection } from "@/lib/admin-leads";
import styles from "./admin.module.css";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" }).format(new Date(iso));

// 엑셀이 수식으로 실행하지 않도록 =, +, -, @ 로 시작하는 값 앞에 ' 를 붙입니다.
const csvCell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

function downloadCsv({ table, dateLabel, columns, rows }: LeadSection) {
  const lines = [
    [dateLabel ?? "접수 일시", ...columns.map(([, label]) => label)],
    ...rows.map((row) => [formatDate(row.created_at), ...columns.map(([key]) => row[key] ?? "")]),
  ];
  const csv = "\uFEFF" + lines.map((line) => line.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${table}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function Dashboard({ sections, rowLimit }: { sections: LeadSection[]; rowLimit: number }) {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const section = sections[active];
  const keyword = query.trim().toLowerCase();
  const rows = section.rows.filter((row) => section.columns.some(([key]) => (row[key] ?? "").toLowerCase().includes(keyword)));

  return (
    <>
      <div className={styles.cards}>
        {sections.map((s, i) => (
          <button key={s.table} type="button" className={i === active ? styles.cardOn : styles.card} aria-pressed={i === active} onClick={() => setActive(i)}>
            <span>{s.title}</span>
            <strong>{s.total.toLocaleString("ko-KR")}<small>건</small></strong>
          </button>
        ))}
      </div>
      <div className={styles.toolbar}>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="표 내용 검색" aria-label="검색" />
        <button type="button" onClick={() => downloadCsv({ ...section, rows })} disabled={!rows.length}>CSV 내려받기</button>
      </div>
      {section.total > rowLimit && <p className={styles.notice}>최근 {rowLimit.toLocaleString("ko-KR")}건만 표시합니다.</p>}
      <div className={styles.tableWrap}>
        <table>
          <thead>
            <tr><th>{section.dateLabel ?? "접수 일시"}</th>{section.columns.map(([key, label]) => <th key={key}>{label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}><td>{formatDate(row.created_at)}</td>{section.columns.map(([key]) => <td key={key}>{row[key]}</td>)}</tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className={styles.empty}>{keyword ? "검색 결과가 없습니다." : "아직 접수된 내역이 없습니다."}</p>}
      </div>
    </>
  );
}
