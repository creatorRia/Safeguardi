# 내보내기 요청 목록 (한 번에 전달)

작업 중 필요한 에셋은 여기에 모아 두고, 코드에는 `TODO` 주석만 남긴 채 다음 작업을 진행한다.
사용자가 목록 전체를 한 번에 내보내서 전달한다.

- 위치: Figma 시안 복사본 (fileKey `idR5P0xN27rarWJkZitfMk`)
- 형식: 아이콘·로고·장식은 SVG, 사진·화면 캡처류는 PNG 2배 (WebP 변환은 작업자가 함)
- 저장: 아이콘(단색, 글자색을 따름) `src/assets/icons/` / 그 밖의 이미지 `public/images/`

## 받은 것

- [x] 아이콘 7개: arrow-small-right, bookamark, chevron-down, chevron-right, close, menu, warning → `src/assets/icons/`
- [x] 1~18 전부 (2026-12-09, Figma 데스크톱 앱 화면 제어로 직접 내보냄. MCP 사용 안 함)

| #     | 무엇                         | 받은 파일 → 넣은 곳                                                    | 비고                                                                          |
| ----- | ---------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1~3   | 히어로 배경 장식             | `src/assets/images/hero-decor-{desktop,mobile}.svg`                    | 라이트·다크 SVG가 바탕색 한 줄만 달라서 바탕색을 빼고 하나로 합침 (색은 토큰) |
| 4~6   | 로고 카드 AWS·OpenAI·Shopify | `public/images/hero/card-*.svg`                                        | 1024px 이상에서만 보임                                                        |
| 7~8   | 대시보드                     | `public/images/hero/dashboard-{light,dark}-{624,1116,1674,2232}.webp`  | 모바일 시안도 같은 그림(비율 같음)이라 한 벌을 크기별로 씀. 그림자는 CSS      |
| 9~12  | 기능 소개 그림               | `public/images/feature/{why-us,features}-{light,dark}-{585,1170}.webp` | 다크 Why Us 그림은 문구가 라이트와 다르다(시안 그대로)                        |
| 13    | 체크 아이콘(원)              | `src/assets/icons/check-circle.svg`                                    | mask로 씀                                                                     |
| 14~15 | 신뢰 기업 로고 24개          | `public/images/partners/logo-*-{light,dark}.webp`                      |                                                                               |
| 16    | 요금제 체크                  | `src/assets/icons/check.png`                                           | 시안에서 벡터가 아니라 그림(PNG)이라 PNG 2배를 mask로 씀                      |
| 17~18 | GitHub·Slack                 | `src/assets/icons/{github,slack}.svg`                                  | `.icon--github`, `.icon--slack`                                               |

## 시안에 없는 것

- 파비콘: 시안 파일에 파비콘(사이트 아이콘)이 없다. 만들지 정하면 `index.html` 8줄 TODO를 바꾼다.

## 요청했던 목록 (기록용)

### 히어로 (`docs/sections/hero.md`)

| #   | 무엇                         | Figma 위치 (Components 페이지)                                                   | 형식   | 저장             | 코드 TODO 위치      |
| --- | ---------------------------- | -------------------------------------------------------------------------------- | ------ | ---------------- | ------------------- |
| 1   | 데스크톱 배경 라이트         | `--hero-section-desktop` > Light-mode > `bg-hero`                                | SVG    | `public/images/` | `hero.css` `.hero`  |
| 2   | 데스크톱 배경 다크           | `--hero-section-desktop` > Dark-mode > `bg-hero`                                 | SVG    | `public/images/` | 〃                  |
| 3   | 모바일 빛 번짐 2개 + 곡선 선 | `--hero-section-mobile` > `blur` ×2, `line-decoration` (라이트·다크 같은지 확인) | SVG    | `public/images/` | 〃                  |
| 4   | 로고 카드 AWS                | `--hero-section-desktop` > `logo-brand` > `card-brand`                           | SVG    | `public/images/` | `index.html` 히어로 |
| 5   | 로고 카드 OpenAI             | 〃                                                                               | SVG    | `public/images/` | 〃                  |
| 6   | 로고 카드 Shopify            | 〃                                                                               | SVG    | `public/images/` | 〃                  |
| 7   | 대시보드 데스크톱            | `--img-product-desktop`                                                          | PNG 2x | `public/images/` | `index.html` 히어로 |
| 8   | 대시보드 모바일              | `--img-product-mobile`                                                           | PNG 2x | `public/images/` | 〃                  |

### 기능 소개 (`docs/sections/feature.md`)

그림 상자 전체(585 × 522, 배경·둥근 모서리 포함)를 내보내면 된다. 모바일은 같은 그림을 줄여서 쓴다.

| #   | 무엇                                   | Figma 위치 (Components 페이지)                           | 형식   | 저장                                                  | 코드 TODO 위치         |
| --- | -------------------------------------- | -------------------------------------------------------- | ------ | ----------------------------------------------------- | ---------------------- |
| 9   | Why Us 그림 (차트 카드) 라이트         | `--section-page-dektop` > Light-mode, Why-us > `Image`   | PNG 2x | `public/images/`                                      | `index.html` #why-us   |
| 10  | Why Us 그림 다크                       | `--section-page-dektop` > Dark-mode, Why-us > `Image`    | PNG 2x | `public/images/`                                      | 〃                     |
| 11  | Features 그림 (연결 다이어그램) 라이트 | `--section-page-dektop` > Light-mode, Features > `Image` | PNG 2x | `public/images/`                                      | `index.html` #features |
| 12  | Features 그림 다크                     | `--section-page-dektop` > Dark-mode, Features > `Image`  | PNG 2x | `public/images/`                                      | 〃                     |
| 13  | 체크 아이콘 (초록 원 + 흰 체크)        | 목록 항목 안 `Frame` (24 × 24)                           | SVG    | `src/assets/icons/` 또는 `public/images/` (두 색이면) | `checklist.css`        |

### 신뢰 기업 로고 (`docs/sections/partners.md`)

로고 12개: Autodesk, Samsung, Naver, Pandora, McKesson, Politico, Sysco, flex, Shutterfly, havas, Cengage, Hitachi.
시안에서 그림(이미지 채우기)이라 PNG로 내보낸다. 라이트는 회색, 다크는 흰색이라 두 벌이 필요하다.

| #   | 무엇             | Figma 위치 (Mockup 페이지)                                                        | 형식       | 저장             | 코드 TODO 위치          |
| --- | ---------------- | --------------------------------------------------------------------------------- | ---------- | ---------------- | ----------------------- |
| 14  | 로고 12개 라이트 | Landingpage Desktop (라이트) > `--customers-section-desktop` > `image 12~17` ×2줄 | PNG 2x ×12 | `public/images/` | `index.html` #customers |
| 15  | 로고 12개 다크   | Landingpage Desktop (다크) > 같은 위치                                            | PNG 2x ×12 | `public/images/` | 〃                      |

### 요금제 (`docs/sections/pricing.md`)

| #   | 무엇                | Figma 위치 (Mockup 페이지)                         | 형식 | 저장                | 코드 TODO 위치 |
| --- | ------------------- | -------------------------------------------------- | ---- | ------------------- | -------------- |
| 16  | 체크 아이콘 16 × 11 | `--pricing-section` > `check-featurs` > `image 18` | SVG  | `src/assets/icons/` | `pricing.css`  |

### 바닥글 (`docs/sections/footer.md`)

| #   | 무엇                | Figma 위치 (Mockup 페이지)                                  | 형식 | 저장                | 코드 TODO 위치                         |
| --- | ------------------- | ----------------------------------------------------------- | ---- | ------------------- | -------------------------------------- |
| 17  | GitHub 아이콘 18×18 | `--footer-section-desktop` > `social-media` > `githib-icon` | SVG  | `src/assets/icons/` | `index.html` 바닥글, `site-footer.css` |
| 18  | Slack 아이콘 18×18  | `--footer-section-desktop` > `social-media` > `slack`       | SVG  | `src/assets/icons/` | 〃                                     |
