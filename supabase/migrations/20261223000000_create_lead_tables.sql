-- 밀접 홈페이지 폼 저장 테이블
-- Supabase 프로젝트에 적용 완료 (2026-12-23). 새 프로젝트로 옮길 때만 다시 실행하세요.

-- 출시 알림 신청
create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 50),
  location text not null check (char_length(location) between 1 and 100),
  contact text not null check (char_length(contact) between 1 and 20),
  created_at timestamptz not null default now()
);

-- 식당 추천
create table public.restaurant_recommendations (
  id uuid primary key default gen_random_uuid(),
  restaurant_name text not null check (char_length(restaurant_name) between 1 and 100),
  restaurant_location text not null check (char_length(restaurant_location) between 1 and 150),
  contact text not null check (char_length(contact) between 1 and 20),
  created_at timestamptz not null default now()
);

-- 설치 · 입점 문의
create table public.partner_inquiries (
  id uuid primary key default gen_random_uuid(),
  business_name text not null check (char_length(business_name) between 1 and 100),
  business_type text not null check (business_type in ('식당', '편의점', '구내식당', '오피스', '기타')),
  location text not null check (char_length(location) between 1 and 150),
  contact text not null check (char_length(contact) between 1 and 20),
  created_at timestamptz not null default now()
);

-- 연락처가 담기므로 외부에서는 "추가"만 허용하고 조회·수정·삭제는 막습니다.
-- 접수 내역은 /admin 또는 Supabase 대시보드의 Table Editor 에서 확인하세요.
alter table public.registrations enable row level security;
alter table public.restaurant_recommendations enable row level security;
alter table public.partner_inquiries enable row level security;

revoke all on public.registrations, public.restaurant_recommendations, public.partner_inquiries from anon, authenticated;

grant insert (name, location, contact) on public.registrations to anon;
grant insert (restaurant_name, restaurant_location, contact) on public.restaurant_recommendations to anon;
grant insert (business_name, business_type, location, contact) on public.partner_inquiries to anon;

-- /admin 이 서버에서 secret key 로 조회합니다.
grant select on public.registrations, public.restaurant_recommendations, public.partner_inquiries to service_role;

create policy "anon can insert" on public.registrations for insert to anon with check (true);
create policy "anon can insert" on public.restaurant_recommendations for insert to anon with check (true);
create policy "anon can insert" on public.partner_inquiries for insert to anon with check (true);
