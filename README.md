# Novel Ingredient

현실·판타지 생물의 개인용 부산물 도감입니다. 생물 분류, 고기 부위·알·탈피물·분비물, 독성·해독 안내, 가공·활용, 사육·재배·보전 정보를 기록하고 업데이트합니다.

## 실행

1. `.env.example`을 `.env.local`로 복사합니다.
2. Supabase SQL Editor에서 `supabase/schema.sql`을 실행합니다.
3. Supabase Dashboard → Authentication → Providers → Email에서 **Confirm email**을 해제합니다. 화면은 아이디만 받지만, 내부적으로 `아이디@novel-ingredient.local`을 인증 식별자로 사용합니다.
4. `npm run dev`

## 개인정보와 안전

- 모든 행은 RLS로 `auth.uid()` 소유자만 읽고 쓸 수 있습니다.
- 현실 독성·보호종 정보는 교육용 개요와 전문 의료·허가 시설 안내로 기록합니다. 위험 생물의 일반 사육·자가 해독 절차는 제공하지 않습니다.
