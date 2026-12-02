# CLAUDE.md — lucifer-agency

이 파일은 새 세션이 맥락 없이 시작해도 바로 이어서 작업할 수 있도록 남긴 핸드오버 문서입니다. 응답은 **한국어**로 합니다.

## 이 프로젝트는 무엇인가

- 온라인 광고대행사 **LUCIFER(루시퍼)**의 랜딩 페이지입니다. Next.js 14 App Router + TypeScript + Tailwind CSS 3.4.
- **디자인(형태)은 이 저장소의 템플릿을 유지합니다.** 아이보리 배경, 흑백 미니멀, 1/3 라벨 + 2/3 콘텐츠 레이아웃, 섹션 구분선.
- **콘텐츠의 출처는 `lalahaah/lucifer`** (공개 저장소, 단일 `src/app/page.tsx`)입니다. 거기서 *텍스트·이미지·연락처만* 가져오고, 디자인은 가져오지 않습니다.

### ⚠️ 가장 중요한 주의사항

`lalahaah/lucifer`를 이 저장소에 통째로 복사/덮어쓰지 마세요. 한 번 그렇게 해서 템플릿이 사라졌고 revert로 복구했습니다(`f33a077` → `2821af2`). 원본은 다크 테마, 빨간 포인트(`#d9083c`), framer-motion, shadcn/ui, Tailwind v4를 쓰는 완전히 다른 구조입니다. 콘텐츠만 분석해서 템플릿의 알맞은 자리에 넣는 것이 원칙입니다.

## 구조

```
src/
  app/layout.tsx        # lang="ko", SEO 메타데이터, 아이콘, viewport
  app/api/contact/route.ts  # 문의 폼 POST → 검증 → Resend로 이메일 전송
  app/page.tsx          # 섹션 조립 (Header → Hero → WhoWeAre → Clients → Expertise → RecentWork → CTA → Footer)
  app/globals.css       # 폰트 import(Inter, Pretendard), scroll-left 키프레임, word-break: keep-all
  lib/constants.ts      # ★ 모든 콘텐츠 데이터가 여기 있음
  lib/contact.ts        # 문의 폼 스키마·검증(클라이언트/서버 공용)
  components/           # 섹션 컴포넌트 8개 + HeroMotion.tsx (히어로 모션 SVG) + ContactForm.tsx (CTA 섹션의 문의 폼)
public/
  images/hero.jpg (현재 미사용 — 히어로가 모션으로 대체됨), images/portfolio/*, images/clients/*.svg
  LUCIFER_Credential_2023.pdf, golfzonMedia_introduction_2022.pdf
  favicon*, apple-touch-icon.png, site.webmanifest, google00a3….html (Search Console 인증)
```

### 콘텐츠를 바꾸려면 `src/lib/constants.ts`

| 상수 | 쓰이는 곳 |
|---|---|
| `SITE` | 회사명, 이메일, 전화, 주소, 인스타그램, PDF 경로 (Header·CTA·Footer) |
| `CONTACT_FORM` | 문의 폼 예산 구간·동의 문구·성공 메시지 (문의 분야 옵션은 `EXPERTISE_CARDS` 제목 + `otherService`) |
| `HERO_CTA` | 히어로 버튼 2개: `Start a project`(→ `#contact`) · `View works`(→ `#work`) |
| `NAV_LINKS` | Header 메뉴 (`#about`, `#services`, `#work`, `#contact` 앵커) |
| `STATS` | Who We Are 수치 3개 |
| `PROCESS_STEPS` | Who We Are 하단 "How We Work" (Define/Design/Build/Launch) |
| `CLIENT_LOGOS` | Clients 마키 (SVG 로고) |
| `EXPERTISE_CARDS` | What We Do 4개 카드 (`icon` 키는 `Expertise.tsx`의 `iconMap`과 연결) |
| `WORKS` | `featured: true`는 큰 레이아웃 2개, 나머지는 "More Projects" 그리드 |

섹션 앵커 id: `#about`(WhoWeAre), `#services`(Expertise), `#work`(RecentWork), `#contact`(CTA).

### 히어로 모션 그래픽 (`HeroMotion.tsx` + `globals.css`의 `.hm-*`)

- 컨셉 **"빈 캔버스 → 론칭"**: `PROCESS_STEPS`의 Define → Design → Build → Launch를 **10초 루프** SVG로 시각화. 순수 SVG + CSS 키프레임이라 JS/의존성 0, 서버 컴포넌트입니다(`Hero.tsx`의 `"use client"`도 제거). 패널은 사이트 아이보리(`bg-ivory border-black/10`)입니다.
- 구성: 프레임 안 **3×3 모듈 그리드**(셀 중심 100/200/300). 바깥 8칸은 `EXPERTISE_CARDS` 4개 서비스를 의미하는 아이콘입니다. 모서리 4칸 = 주 아이콘(`Expertise.tsx`의 `iconMap`과 같은 경로: 광고 전파 TL · 디지털 타깃 TR · 경험 동심원 BR · 콘텐츠 반짝이 BL — 전부 검정 "선 + 작은 솔리드 점 하나"로 무게를 통일), 변 4칸 = 서비스 설명문 키워드에서 뽑은 보조 글리프(스크린 T · 커서 R · 핀 B · 비디오 카메라 L — 더 가는 선 + 회색 `ink="#666"`로 위계를 낮춤). 중앙 칸은 론칭 원점입니다. 서비스 구성이 바뀌면 `Slot` 단위로 교체하세요. pop 순서는 모서리 먼저(p0–p3) → 변(p4–p7)이고, 아이콘 내부는 `currentColor`(= `Slot`의 `ink`)를 쓰며 틴트 채움은 `fillOpacity`라 배경색 위에서 자연스럽게 섞입니다. 재생 버튼은 유튜브 로고처럼 보여 카메라로 교체했습니다.
- `Slot`은 바깥 `<g transform>`(위치·스케일)과 안쪽 `<g class="hm-pop …">`(애니메이션)을 분리합니다. 같은 요소에 두면 CSS `transform`이 SVG `transform` 속성을 덮어씁니다.
- 타임라인(%): Define 0–20 · Design 20–42 · Build 42–70 · Launch 70–96 · 96–100 페이드아웃. Launch는 가운데 점이 점화(scale)되고 링 3개가 프레임 밖까지 퍼집니다(화살표는 사용자 요청으로 제거). 요소별 `@keyframes hm-*`의 퍼센트를 수정하면 구간이 바뀝니다. 키프레임 블록은 타임라인 표에서 생성한 것이라 손으로 고칠 땐 퍼센트 오타에 주의하세요.
- **베이스 스타일 = 완성된 최종 프레임**입니다. 키프레임이 숨김 상태에서 시작해 채워 넣는 구조라서, `prefers-reduced-motion`에서는 `animation: none`으로 최종 프레임만 정지 상태로 보입니다. 새 요소를 추가할 때도 이 원칙을 지키세요.
- 선 그리기는 `pathLength={1}` + `stroke-dasharray: 1 2`(갭 > 경로 길이)로 처리합니다. `1 1`이나 `1`로 바꾸면 숨김 상태에서 점/조각이 남습니다.
- 확산 링은 `vector-effect: non-scaling-stroke`가 없으면 확대되며 선이 굵어집니다. 링은 기본 이징보다 완만한 `.hm .hm-ring` 이징을 씁니다(기본이면 너무 빨리 패널 끝에 닿음).
- 검증 팁: `document.getAnimations().forEach(a => { a.pause(); a.currentTime = ms })`로 특정 시점을 고정해 Playwright로 캡처하세요.
- **히어로 CTA(`.hero-cta`)**: 모션과 같은 10초 루프를 써서 Launch 구간(76–90%)에 버튼 둘레로 속 빈 테두리(`::after`)가 퍼지고 화살표가 한 번 밀립니다. CTA는 모션 안에 넣지 않고 **항상 보이는 실제 링크**로 둡니다(루프마다 사라지면 전환·키보드 접근성이 떨어짐). `box-shadow` 스프레드는 채워진 블러로 보여 쓰지 않습니다. 모션 길이(10s)나 Launch 퍼센트를 바꾸면 `hero-cta-*` 키프레임도 같이 맞추세요(검증: `getAnimations()`로 `.hero-cta`와 `.hm-all`의 `currentTime`이 같은지 확인).

### 문의 폼 (`ContactForm.tsx` + `api/contact/route.ts` + `lib/contact.ts`)

- `#contact`(CTA 섹션)에 있습니다. 필드: 이름*, 회사/브랜드, 이메일*, 연락처, 문의 분야, 예산 범위, 문의 내용*, 개인정보 동의*. 문의 분야·예산을 받는 이유는 리드 우선순위 판단입니다.
- **전달 방식**: `POST /api/contact` → `validateContact`(서버가 최종 검증) → Resend REST API(`fetch`, SDK/의존성 없음)로 대표 메일함에 전송. `reply_to`가 문의자 이메일이라 메일에서 바로 답장하면 됩니다.
- **환경변수** (`.env.example` 참고, 로컬은 `.env.local`, 배포는 호스팅의 환경변수):
  - `RESEND_API_KEY` — **없으면 503**을 반환하고 폼은 "메일로 직접 보내 주세요" 폴백(입력값 유지)을 보여줍니다. 즉, 키 설정 전에는 문의가 **전달되지 않습니다.**
  - `CONTACT_TO_EMAIL` — 수신 주소(기본 `SITE.email`).
  - `CONTACT_FROM_EMAIL` — 발신 주소. 기본값 `onboarding@resend.dev`는 **Resend 계정 본인 이메일로만** 발송됩니다. 다른 수신자는 Resend에서 도메인을 인증한 뒤 설정하세요.
- 스팸 방어는 서버 검증 + 숨은 허니팟(`website` 필드, 채워지면 200을 주되 발송 안 함)까지만 합니다. 실제 스팸이 보이면 그때 레이트리밋/캡차를 추가하세요. 제목/본문의 제어문자(개행)는 제거해 헤더 주입을 막습니다.
- 서버 로그에는 상태 코드와 Resend 오류 메시지만 남기고 **문의 내용(개인정보)은 로그에 남기지 않습니다.**
- 폼 검증 규칙이나 옵션을 바꿀 땐 `lib/contact.ts`와 `constants.ts`의 `CONTACT_FORM`만 수정하면 클라이언트/서버가 함께 바뀝니다.
- 검은 배경 섹션이라 전역 `a/button:focus { outline: #000 }`가 안 보입니다. 이 섹션의 포커스 링은 `focus:outline-white`로 덮어씁니다.
- ⚠️ **동의 문구(`CONTACT_FORM.consentText`)는 임시 문구입니다.** 수집 항목·목적·보유기간을 담은 실제 개인정보처리방침 링크를 사용자(대표)가 확정해 반영해야 합니다.
- 검증 팁: 실제 키 없이 서버 경로를 테스트하려면 `NODE_OPTIONS="--require mock.js"`로 `global.fetch`를 가로채 Resend 호출을 캡처하세요. Playwright 요소 캡처에서 sticky 헤더가 겹쳐 보이는 건 정상입니다.

## 실행 / 검증

```bash
npm ci
npm run dev        # 개발 서버
npm run build      # 프로덕션 빌드 (이 변경 후 항상 통과 확인)
npx next lint
npx tsc --noEmit   # .next 캐시가 오래됐으면 rm -rf .next 후 실행
```

`tsconfig.tsbuildinfo`는 저장소에 추적되는 빌드 캐시입니다. 빌드하면 바뀌므로 **커밋하지 말고** `git restore tsconfig.tsbuildinfo` 하세요.

## 알려진 제약 / 구현 메모

- **클라이언트 로고 SVG는 전부 흰색(`fill:#FFFFFF`)** — 원본이 다크 테마용입니다. 아이보리/흰 박스에서는 안 보이므로 `Clients.tsx`에서 `brightness-0 opacity-50`(hover 시 `opacity-100`)로 검정 처리합니다. SVG 파일 자체는 수정하지 않습니다. 새 로고를 추가할 때도 같은 처리가 적용됩니다.
- 마키는 `-50%` 이동 루프라서 목록이 **동일한 두 반쪽**이어야 이음새가 없습니다(`Clients.tsx`의 `HALF`). 화면 밖 로고도 보이도록 `loading="eager"`를 씁니다.
- **모바일**: Expertise와 Featured Work는 `md` 미만에서 세로로 쌓입니다(`flex-col md:flex-row`, `w-full md:w-*`). 원래 가로 1/3+2/3 그대로 두면 390px에서 가로 스크롤이 생깁니다. 데스크톱 레이아웃은 건드리지 않습니다.
- 한글 줄바꿈은 `globals.css`의 `word-break: keep-all`로 어절 단위입니다.
- `tailwind.config.ts`의 `fontSize`가 기본값을 덮어씁니다(`xs`=0.875rem 등). 일반 Tailwind 크기와 다르니 주의하세요.
- 이미지는 `next/image`를 쓰고, 포트폴리오 이미지는 웹용으로 리사이즈(최대 폭 1200px)한 JPG입니다. 원본 대용량(수 MB) 파일을 그대로 넣지 마세요.
- 샌드박스(클라우드 세션)에서는 Google Fonts / jsDelivr(Pretendard) CDN이 막혀 **폰트 렌더링을 검증할 수 없습니다.** 폰트 관련 이슈는 로컬이나 프리뷰 배포에서 확인하세요.
- 화면 검증은 `next build && next start` 후 Playwright로 합니다. 재빌드 전에 `pkill -f next-server`로 기존 서버를 완전히 끄세요(안 끄면 CSS 해시가 어긋나 스타일이 사라져 보입니다). 풀페이지 캡처 전에는 끝까지 스크롤해서 lazy 이미지를 불러오세요.

## 미확정 / 확인 필요

- **인스타그램 URL**: 원본에는 `@lucifer.comm` 핸들만 있고 링크는 `#`이었습니다. `https://www.instagram.com/lucifer.comm`은 추정값입니다.
- 템플릿의 "Year Founded 2020"은 원본에 근거가 없어 **제외**했습니다. 설립 연도를 알게 되면 `STATS`에 추가하세요.
- 원본의 빨간 포인트 컬러와 스크롤 애니메이션(framer-motion)은 **의도적으로 가져오지 않았습니다.** 도입 여부는 사용자와 먼저 합의하세요.
- 연락처(이메일·전화·주소)는 원본 값 그대로입니다.
- 포트폴리오 링크 중 일부는 대표 사이트 홈(골프존, 크레버스)이거나 PDF입니다. 개별 프로젝트 URL이 생기면 `WORKS[].href`를 교체하세요.

- **문의 폼 전달 설정**: Resend 계정/API 키와 발신 도메인은 사용자가 준비해야 합니다(위 문의 폼 섹션). 키를 코드나 저장소에 넣지 마세요.

## 작업 규칙

- `main`에는 **사용자가 명시적으로 요청할 때만** 푸시합니다. 평소 작업은 기능 브랜치에서 합니다.
- 강제 푸시(`--force`)와 히스토리 재작성 금지. 되돌릴 때는 `git revert`를 씁니다.
- 사용자가 요청하지 않으면 PR을 만들지 않습니다.
- 사용자(Laha park, 라운드미디어/루시퍼 대표)는 **실행 중심의 직관적이고 날카로운 톤**을 선호합니다. 수익화/MVP 우선, 불필요하게 무거운 기술 스택은 피합니다.
- 요청이 모호하면 구현 전에 한 줄로 확인하세요. 이번 프로젝트에서 "가져와서 덮어써 달라"가 "콘텐츠만 배치해 달라"였던 것처럼, 범위를 잘못 이해하면 되돌리는 비용이 큽니다.
