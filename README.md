# 밀접 (MealJeop) 홈페이지

식당 키오스크 맞춤 영양제 서비스 '밀접'의 랜딩 페이지. Next.js(App Router) + Supabase, Vercel 배포.

## 실행

```bash
npm install
cp .env.example .env.local   # Supabase 값 입력
npm run dev
```

## 구조

- `app/page.tsx` 섹션 조립, `components/` 섹션별 컴포넌트, `app/globals.css` 스타일
- `app/app/page.tsx`, `components/app/` 설치한 PWA 가 여는 앱 체험 화면 (예시 데이터, 설치 장소 추천만 실제 접수)
- `app/api/leads/route.ts` 폼 저장 API, `lib/leads.ts` 폼별 테이블·필드 정의
- `supabase/migrations/` 테이블과 RLS 정책

## Supabase 설정

1. Supabase SQL Editor 에서 `supabase/migrations/` 의 SQL 을 한 번 실행합니다.
2. Vercel 프로젝트 환경변수에 `.env.example` 의 값들을 등록하고 다시 배포합니다.

| 폼 | 테이블 |
| --- | --- |
| 출시 알림 신청 | `registrations` |
| 식당 추천 | `restaurant_recommendations` |
| 설치 · 입점 문의 | `partner_inquiries` |

외부에서는 추가만 가능하며, 접수 내역은 `/admin` 에서 로그인해 확인합니다.

이 저장소는 공개 상태이므로 관리자 비밀번호와 secret key 는 코드에 적지 말고 환경변수로만 관리하세요.

## 관리자 계정

계정은 `admin_users` 테이블에 비밀번호 해시로 저장됩니다. 테이블이 비어 있으면 `ADMIN_PASSWORD` 로 처음 로그인할 때 첫 계정이 만들어지고, 이후 계정 추가·삭제와 비밀번호 변경은 `/admin` 화면에서 합니다.

날씨는 [Open-Meteo](https://open-meteo.com) 무료 API(비상업적 용도)를 사용합니다.
