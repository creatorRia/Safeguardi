# 디자인 토큰

시안 파일(사용자 복사본) fileKey: `idR5P0xN27rarWJkZitfMk`
값은 Figma에서 확인한 것만 적는다. 추측 금지. 확인 안 된 항목은 `미확인`.

## 페이지 목록 (get_metadata, 2026-12-07)

| 페이지 ID | 이름                | 용도                                 |
| --------- | ------------------- | ------------------------------------ |
| `1:10`    | ⚡ Cover            |                                      |
| `0:1`     | 💀 Wireframe        |                                      |
| `1:2`     | 💎 Mockup + License | 데스크톱/모바일 라이트/다크 시안     |
| `1:3`     | 🎨 Colors           | 색상 토큰                            |
| `1:4`     | ✏️ Typography       | 글꼴 토큰                            |
| `1:9`     | 📐 Grid             | 그리드(컬럼, 여백)                   |
| `1:8`     | 🔛 Whitespace       | 간격 토큰                            |
| `1:5`     | 👻 Shadow           | 그림자 토큰                          |
| `23:1611` | 🔍 Blur             | 블러 토큰                            |
| `1:6`     | 😀 Icons            | 아이콘 (에셋은 사용자가 직접 내보냄) |
| `1:7`     | 🔷 Components       | 버튼 등 컴포넌트                     |
| `78:6794` | 📂 Archive          | 사용 안 함                           |

## 프레임

- 반응형 기준점: Mobile ~767px / Tablet 768~1023px / Desktop 1024px~ (그리드 가이드 기준, `docs/responsive.md`)
- 시안 화면 프레임 폭: Desktop 1440px, **Mobile 393px** (Grid 가이드의 Mobile 프레임 428px과 다름)

### 그리드 (Grid 페이지 화면에서 확인, 2026-12-07)

| 이름    | 프레임      | 컬럼 | 컬럼 폭 | 거터 | 정렬    | 좌우 여백          | 콘텐츠 폭 (계산)     |
| ------- | ----------- | ---- | ------- | ---- | ------- | ------------------ | -------------------- |
| Desktop | 1440 × 1024 | 12   | 85      | 24   | Center  | (1440−1284)/2 = 78 | 12×85 + 11×24 = 1284 |
| Tablet  | 834 × 1194  | 6    | 109     | 24   | Center  | (834−774)/2 = 30   | 6×109 + 5×24 = 774   |
| Mobile  | 428 × 926   | 4    | Auto    | 24   | Stretch | 24                 | 428 − 48 = 380       |

- 시안 파일에 **Tablet 그리드(834px)** 가 정의돼 있다. 단, 태블릿 화면 시안은 없다.
- 헤더의 실제 좌우 여백은 48px로 (`docs/sections/site-header.md`), 그리드 여백 78px과 다르다.
  → 헤더만 넓게 쓰는지 섹션 작업 때 비교 확인

## 간격 (Whitespace 페이지 화면에서 확인)

1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 80, 96, 112, 128, 144,
160, 176, 192, 208, 224, 240, 256, 288, 320, 384 (px)

- Tailwind CSS 기본 간격 체계와 같다 (4px 단위 = 1 단계).
- 30% 축소 화면의 작은 글자를 확대해서 읽은 값. 1~48px은 선명, 그 위는 Tailwind 체계와 일치해서 신뢰.

## 그림자 (Shadow 페이지)

이름만 확인: `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-floating`
세부 값(x, y, blur, spread, 색)은 미확인 → 섹션에서 실제로 쓰는 것만 그때 확인한다.

## 기타 스타일 (오른쪽 패널 Styles 목록)

- Color styles: `blur-color`
- Effect styles: `blur-effect`, `shadow`
- 모서리 반경(radius): 전용 페이지 없음 → 섹션 작업 때 확인

## 글꼴 (Typography)

출처: `get_variable_defs` 노드 `16:130` (Typography 페이지의 `Typography` 프레임), 2026-12-07

> 참고: 페이지 ID(`1:4`)로는 호출이 실패한다 ("You currently have nothing selected").
> 페이지 안의 **프레임 노드 ID**로 호출해야 한다.

### 서체 두 가지

| 용도           | 서체           | 해당 토큰                            |
| -------------- | -------------- | ------------------------------------ |
| 본문 (12~18px) | Inter          | `text-xs` ~ `text-lg`                |
| 제목 (20px~)   | SF Pro Display | `text-xl` ~ `text-7xl`, `headline-*` |

자간(letterSpacing)은 모든 토큰이 **0**.

**구현 결정 (2026-12-07):** SF Pro Display는 라이선스상 웹폰트로 배포하지 않는다.
`font-family`에 이름만 적어 맥·iOS에서는 설치된 SF Pro를, 그 밖의 기기에서는 Inter를 쓴다.

### 크기 / 줄 높이 (px)

| 토큰            | 서체           | 크기 | 줄 높이 | 줄 높이 비율 | 정의된 굵기                     |
| --------------- | -------------- | ---- | ------- | ------------ | ------------------------------- |
| `text-xs`       | Inter          | 12   | 16      | 1.333        | 100·200·300·400·500·600·700·800 |
| `text-sm`       | Inter          | 14   | 22      | 1.571        | 〃                              |
| `text-base`     | Inter          | 16   | 24      | 1.5          | 〃                              |
| `text-lg`       | Inter          | 18   | 28      | 1.556        | 〃                              |
| `text-xl`       | SF Pro Display | 20   | 32      | 1.6          | 400·500·700                     |
| `text-2xl`      | SF Pro Display | 24   | 38      | 1.583        | 〃                              |
| `text-3xl`      | SF Pro Display | 30   | 42      | 1.4          | 〃                              |
| `text-4xl`      | SF Pro Display | 36   | 52      | 1.444        | 〃                              |
| `text-5xl`      | SF Pro Display | 48   | 72      | 1.5          | 〃                              |
| `text-6xl`      | SF Pro Display | 60   | 86      | 1.433        | 〃                              |
| `text-7xl`      | SF Pro Display | 72   | 108     | 1.5          | 〃                              |
| `headline-7xl`  | SF Pro Display | 72   | 86      | 1.194        | 〃                              |
| `headline-hero` | SF Pro Display | 80   | 102     | 1.275        | 〃                              |

### 시안 데이터의 이상한 점 (확인 필요)

- `text-lg/extrabold`만 크기가 **16**으로 되어 있음 (나머지 text-lg는 18) → 오타로 보임
- `text-*/black`이 Extra Bold(800)로 정의됨 → 900(Black) 굵기는 시안에 없음
- `headline-hero/regular`의 줄 높이가 `1.02`로 되어 있음 (medium·bold는 102px) → 102px 오타로 보임

### 이 노드에서 함께 나온 색상 변수

| 변수            | 값        |
| --------------- | --------- |
| `Base/Black`    | `#000000` |
| `Base/White`    | `#ffffff` |
| `Gray/gray-50`  | `#f9fafb` |
| `Gray/gray-300` | `#d1d5db` |
| `Gray/gray-400` | `#9ca3af` |

## 색상 (Colors 페이지 화면에서 확인, 2026-12-07)

"Global color collection". 색상 팔레트(원색)만 정의돼 있고,
**라이트/다크용 용도별 색(배경, 본문 글자 등)은 정의돼 있지 않다.**
→ 용도별 색은 섹션 작업 때 라이트/다크 시안에서 확인해 연결한다.

### Brand color

| 이름          | 값        |
| ------------- | --------- |
| Primary 300   | `#9FE870` |
| Secondary 800 | `#37462D` |

### Base

| 이름  | 값        | 비고                                                             |
| ----- | --------- | ---------------------------------------------------------------- |
| White | `#FFFFFF` |                                                                  |
| Black | `#0F0F0F` | Typography 노드의 변수 `Base/Black`은 `#000000` → 차이 확인 필요 |

### 팔레트 (50 ~ 950)

| 단계 | Primary   | Secondary | Gray      | Danger    | Success   | Warning   |
| ---- | --------- | --------- | --------- | --------- | --------- | --------- |
| 50   | `#F1FCE9` | `#F3F6EF` | `#F9FAFB` | `#FEF2F2` | `#F0FDF4` | `#FFFBEB` |
| 100  | `#E1F8CF` | `#E4EBDC` | `#F3F4F6` | `#FEE2E2` | `#DCFCE7` | `#FEF3C7` |
| 200  | `#C4F2A4` | `#CADABC` | `#E5E7EB` | `#FECACA` | `#BBF7D0` | `#FDE68A` |
| 300  | `#9FE870` | `#AAC195` | `#D1D5DB` | `#FCA5A5` | `#86EFAC` | `#FCD34D` |
| 400  | `#7BD942` | `#8BA972` | `#9CA3AF` | `#F87171` | `#4ADE80` | `#FBBF24` |
| 500  | `#5BBF23` | `#6E8E54` | `#6B7280` | `#EF4444` | `#22C55E` | `#F59E0B` |
| 600  | `#449818` | `#547040` | `#4B5563` | `#DC2626` | `#16A34A` | `#D97706` |
| 700  | `#357417` | `#425734` | `#374151` | `#B91C1C` | `#15803D` | `#B45309` |
| 800  | `#2E5C18` | `#37462D` | `#1F2937` | `#991B1B` | `#166534` | `#92400E` |
| 900  | `#294E19` | `#313D2A` | `#111827` | `#7F1D1D` | `#14532D` | `#78350F` |
| 950  | `#122B08` | `#182013` | `#030712` | `#450A0A` | `#052E16` | `#451A03` |

- Gray / Danger / Success / Warning은 Tailwind CSS 기본 팔레트(gray, red, green, amber)와 같다.
- Gray 50·300·400은 Typography 노드의 변수 값과 일치 (화면 판독값 검증됨).
