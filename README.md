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
