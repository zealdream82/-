// 폼 종류별 저장 테이블과 필드별 최대 길이 (supabase/migrations 의 제약과 동일)
export const LEAD_FORMS = {
  notify: {
    table: "registrations",
    fields: { name: 50, location: 100, contact: 20 },
  },
  recommend: {
    table: "restaurant_recommendations",
    fields: { restaurant_name: 100, restaurant_location: 150, contact: 20 },
    optional: { category: 10, reason: 300 },
  },
  partner: {
    table: "partner_inquiries",
    fields: { business_name: 100, business_type: 10, location: 150, contact: 20 },
  },
} as const;

export type LeadKind = keyof typeof LEAD_FORMS;

export const BUSINESS_TYPES = ["식당", "편의점", "구내식당", "오피스", "기타"];

export function parseLead(input: unknown) {
  if (typeof input !== "object" || input === null) return null;
  const { kind, values } = input as { kind?: unknown; values?: unknown };
  if (typeof kind !== "string" || !Object.hasOwn(LEAD_FORMS, kind)) return null;
  if (typeof values !== "object" || values === null) return null;

  const form = LEAD_FORMS[kind as LeadKind];
  const row: Record<string, string> = {};
  for (const [field, max] of Object.entries(form.fields)) {
    const raw = (values as Record<string, unknown>)[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value || value.length > max) return null;
    row[field] = value;
  }
  for (const [field, max] of Object.entries("optional" in form ? form.optional : {})) {
    const raw = (values as Record<string, unknown>)[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (value.length > max) return null;
    if (value) row[field] = value;
  }
  if (row.business_type && !BUSINESS_TYPES.includes(row.business_type)) return null;
  return { table: form.table, row };
}
