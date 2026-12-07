# Safeguardi 랜딩페이지 퍼블리싱 — 프로젝트 규칙

크몽 퍼블리싱 포트폴리오용 샘플. "의뢰받은 피그마 시안을 실무 수준으로 퍼블리싱한 사례"로 보여준다.

## 시안

- Figma Community: "UI/UX Project - SafeguardI SAAS Landing Page Design"
  https://www.figma.com/design/iolBGGQC7PvhVKD7CKtLuD/
- 프레임: 데스크톱 라이트/다크, 모바일 라이트/다크 (태블릿 시안 없음)
- 섹션 순서: 상단 배너 → 헤더 → 히어로 → 기능 소개 ×2 → 신뢰 기업 로고 → 요금제 비교표 → 푸터
- 라이선스: 개인·클라이언트 작업 가능. 시안 재판매·유료 디지털 상품 제작 금지.
  README에 디자인 출처와 디자이너를 반드시 명시한다.

## 기술 스택

- HTML / CSS / 바닐라 JS. 프레임워크·CSS 전처리기 쓰지 않음
- Vite(vanilla)로 개발 서버와 빌드. 결과물은 `dist/` 정적 파일
- 폰트 (텍스트는 나중에 한글로 교체 예정)
  - 본문(12~18px): Inter (Google Fonts) / 제목(20px~): SF Pro Display / 한글: Pretendard
  - SF Pro Display는 라이선스상 웹폰트로 배포하지 않는다. 기기에 설치된 경우에만 쓰고(맥·iOS),
    없으면 Inter로 대체된다 (사용자 결정). 폰트 파일을 public/fonts에 넣지 말 것.
- Prettier로 포맷 (`npm run format`), git으로 버전 관리

## 폴더 구조

```
index.html                 마크업 (섹션 뼈대)
src/main.js                스크립트 진입점 (초기화만)
src/scripts/               기능별 JS (theme.js …)
src/styles/main.css        CSS 진입점. @layer 순서 정의 + @import
src/styles/reset.css       브라우저 기본값 초기화
src/styles/tokens.css      디자인 토큰 (primitive → semantic, 라이트/다크)
src/styles/base.css        태그 기본 스타일 (클래스 없음)
src/styles/layout/         .container 등 배치 전용
src/styles/components/     BEM 블록 1개 = 파일 1개
src/styles/utilities.css   .sr-only, .skip-link 등
src/assets/icons/          아이콘 SVG (사용자가 내보냄, CSS에서 상대 경로로 사용)
public/images|fonts        직접 내보낸 에셋 (가공 없이 그대로 복사됨)
docs/design-tokens.md      시안에서 뽑은 토큰 기록
docs/sections/<섹션>.md    섹션별 레이아웃·크기·간격·텍스트 기록
```

## CSS 규칙

- **레이어 순서**: `reset → tokens → base → layout → components → utilities` (뒤가 이긴다)
- **토큰**: 컴포넌트는 semantic 토큰(`--color-text`, `--space-4` …)만 쓴다.
  `--palette-*`(원색)를 컴포넌트에서 직접 쓰지 않는다. 하드코딩 색상 금지.
- **테마**: 기본 라이트 → OS 다크면 다크 → `<html data-theme="light|dark">`가 있으면 그 값이 최우선.
  다크 값은 tokens.css의 두 블록(`@media` 안, `[data-theme='dark']`)에 **똑같이** 적는다.
- **반응형**: 모바일 우선. 기본 스타일 = 모바일, 넓은 화면은 `min-width`로 덮어쓴다.
  - 기준점은 시안 Grid 가이드(Mobile / Tablet / Desktop)를 따른다 (사용자 결정):
    - 0~767px **Mobile** (4컬럼, 좌우 24px) / 768~1023px **Tablet** (6컬럼, 좌우 30px) /
      1024px~ **Desktop** (12컬럼, 콘텐츠 최대 1284px)
  - 태블릿 화면 시안은 없다. 섹션마다 데스크톱·모바일 중 무엇을 따를지는 `docs/responsive.md`의 표를 따른다.
  - 표에 없는 경우나 깨지는 곳이 있으면 기준점을 추가하기 전에 사용자에게 묻는다.
  - CSS 변수는 미디어 쿼리에 못 쓰므로 숫자를 직접 적는다. 값 변경 시 전체 검색으로 함께 수정.
  - 320px부터 1920px까지 가로 스크롤 없이 깨지지 않아야 한다.
- **단위**: 글자 크기·간격은 rem, 테두리는 px.
- **한글**: `word-break: keep-all` (base.css에 적용됨), 본문 줄 간격 1.6 전후.

## 클래스 이름 (BEM)

- `block__element--modifier` 예) `.pricing__table`, `.feature--reverse`, `.button--primary`
- 블록 이름은 역할 기준 (`.hero`, `.site-header`), 모양 기준 금지 (`.green-box` ✕)
- 요소는 한 단계만: `.card__title` ○, `.card__header__title` ✕
- 상태는 `is-*` 클래스 또는 aria 속성: `.is-open`, `[aria-expanded='true']`
- JS는 클래스 대신 `data-*` 속성으로 요소를 찾는다 (디자인 수정이 JS를 깨뜨리지 않게)

## 마크업·접근성

- 시맨틱: `header / nav / main / section / footer`. 섹션마다 제목(h2)을 둔다.
- 제목 순서: h1은 히어로에 하나만. 단계 건너뛰지 않기 (h2 다음 h4 ✕)
- 키보드: 모든 기능을 Tab/Enter/Space/Esc로 조작 가능. `:focus-visible` 포커스 링 유지
- 이미지: 의미 있는 이미지는 alt 작성, 장식 이미지는 `alt=""`
- 명도 대비 AA: 본문 4.5:1, 큰 글자·UI 요소 3:1
- 요금제는 시맨틱 `<table>`: `caption`, `thead`, `th scope="col|row"` 사용
  - 767px 이하는 플랜별 카드 `<ul>`로 따로 마크업하고, 안 쓰는 쪽은 `display: none` (A안, 사용자 결정)
  - 요금 정보를 고칠 때는 표와 카드 두 곳을 함께 고친다
  - ✓ 칸은 `.sr-only` "포함", 빈 칸은 "미포함". `<th>` 안에 제목 태그(h3 등) 금지
- 본문 바로가기 링크(`.skip-link`) 유지

## 이미지

- WebP 우선(필요하면 `<picture>`로 대체 포맷), `width`/`height` 속성으로 자리 확보
- 첫 화면 밖 이미지는 `loading="lazy" decoding="async"`, 히어로 이미지는 lazy 금지
- 에셋은 사용자가 Figma에서 직접 내보낸다. 아이콘은 `src/assets/icons/`, 그 밖의 이미지는 `public/images/`
  - 아이콘은 `.icon--이름` 클래스(CSS mask)로 쓰고 색은 글자색을 따른다 (`components/icon.css`)

## 작업 방식

- 단계별로 진행. 각 단계가 끝나면 멈춰서 결과를 보고하고 확인을 받는다.
- 주요 결정(구조, 클래스 규칙, 기준점 등)은 이유를 짧게 설명한다.
  (사용자가 의뢰인 질문에 직접 답할 수 있어야 함)
- **시안 값을 모르면 추측하지 말고 묻는다.** 미정 값은 `TODO` 주석으로 남긴다.
- 커밋 전 `npm run format:check` 통과.

## Figma MCP 사용 규칙 (호출 횟수 제한 있음, 아껴 쓸 것)

- 시안 파일 (사용자 계정 복사본): https://www.figma.com/design/idR5P0xN27rarWJkZitfMk/
  (fileKey `idR5P0xN27rarWJkZitfMk`)
- MCP 호출 전에 무엇을 몇 번 호출할지 먼저 알리고 승인을 받는다.
- 같은 노드를 두 번 읽지 않는다. 읽은 결과는 반드시 파일로 저장하고 이후엔 그 파일을 참고한다.
  - `docs/design-tokens.md`: 색상, 폰트, 간격, 반경, 그림자 (라이트/다크 모두)
  - `docs/sections/<섹션이름>.md`: 섹션별 레이아웃, 크기, 간격, 텍스트
- 호출 순서
  1. 디자인 토큰: Colors / Typography 페이지에서 변수와 스타일만 한 번에 추출
  2. 섹션 작업: 데스크톱 라이트 프레임에서 섹션 단위로 한 번씩만 읽기
     (모바일·다크는 꼭 필요한 섹션만)
- 한도에 걸리면 멈추고 알린다. 그다음부터는 사용자가 주는 캡처로 진행.
- 이미지·아이콘 에셋은 MCP로 받지 않는다 (사용자가 직접 내보냄: 아이콘 `src/assets/icons/`, 이미지 `public/images/`).
