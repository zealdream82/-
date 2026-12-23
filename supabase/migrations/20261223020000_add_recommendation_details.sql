-- 앱 화면의 "설치 장소 추천"에서 함께 받는 선택 항목
alter table public.restaurant_recommendations
  add column category text check (char_length(category) <= 10),
  add column reason text check (char_length(reason) <= 300);

grant insert (category, reason) on public.restaurant_recommendations to anon;
