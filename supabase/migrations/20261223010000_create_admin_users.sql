-- /admin 로그인 계정. 비밀번호는 scrypt 해시로만 저장합니다.
create table public.admin_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique check (username ~ '^[a-z0-9_.-]{3,30}$'),
  password_hash text not null,
  created_at timestamptz not null default now()
);

-- 정책을 만들지 않아 외부 키로는 접근할 수 없고, 서버의 secret key 만 사용할 수 있습니다.
alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
grant select, insert, update, delete on public.admin_users to service_role;
