-- 앱 화면(/app)의 이용 기록. 로그인이 없어 기기마다 임의의 id 로만 구분합니다.
create table public.app_users (
  id uuid primary key default gen_random_uuid(),
  concerns text[] not null default '{}',
  notices_read_at timestamptz,
  created_at timestamptz not null default now()
);

-- 포인트와 체험 잔액은 따로 저장하지 않고 이 기록의 합계로 계산합니다.
create table public.app_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.app_users (id) on delete cascade,
  type text not null check (type in ('join', 'take', 'manual', 'vending', 'charge', 'concern_on', 'concern_off', 'cheer', 'gift', 'badge')),
  item text check (char_length(item) <= 100),
  amount integer not null default 0,
  points integer not null default 0,
  -- 같은 날 같은 영양제가 두 번 적립되는 것 등을 막는 키
  dedupe_key text check (char_length(dedupe_key) <= 100),
  created_at timestamptz not null default now(),
  unique (user_id, dedupe_key)
);

create index app_events_user_created_idx on public.app_events (user_id, created_at desc);
create index app_events_created_idx on public.app_events (created_at desc);

create view public.app_user_summary with (security_invoker = true) as
select
  u.id,
  u.concerns,
  u.notices_read_at,
  u.created_at,
  coalesce(sum(e.points), 0)::integer as points,
  coalesce(sum(e.amount), 0)::integer as wallet,
  (count(*) filter (where e.type in ('take', 'manual', 'vending')))::integer as intakes,
  coalesce(array_agg(e.item order by e.created_at) filter (where e.type = 'badge'), '{}') as badges,
  coalesce(max(e.created_at), u.created_at) as last_active_at
from public.app_users u
left join public.app_events e on e.user_id = u.id
group by u.id;

-- 정책을 만들지 않아 외부 키로는 접근할 수 없고, 서버의 secret key 만 사용할 수 있습니다.
alter table public.app_users enable row level security;
alter table public.app_events enable row level security;
revoke all on public.app_users, public.app_events, public.app_user_summary from anon, authenticated;
grant select, insert, update on public.app_users to service_role;
grant select, insert on public.app_events to service_role;
grant select on public.app_user_summary to service_role;
