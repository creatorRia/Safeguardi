# 요금제 비교 (pricing)

출처 (MCP 사용 안 함)

- Figma Copy as code > CSS (all layers), Mockup 페이지 `--pricing-section` 데스크톱·모바일 (라이트), 2026-12-08
  원본: `docs/figma-css/pricing-desktop-light.css`, `docs/figma-css/pricing-mobile-light.css`
- 다크 색: 데스크톱 다크 `--pricing-section` 선택 → 오른쪽 패널 Selection colors + 캔버스 확대
- 포함/미포함(체크) 배치: 캔버스 확대로 확인 (Copy as code에는 숨긴 체크도 똑같이 나온다)
- 구조 결정(표 + 모바일 카드 A안): `docs/responsive.md` 5번

## 구성

- 머리: 작은 제목 "Pricing" → 제목 h2 "SafeguardI for free with your whole team" + 회색 "Upgrade for unlimited access"
- 768px 이상: 비교표 `<table>` (기능 이름 열 + 플랜 3개 = 4열)
- 767px 이하: 플랜별 카드 3장 `<ul>` (포함 기능만)

### 포함 기능 (✓)

| 기능                        | Free | Standard | Premium |
| --------------------------- | :--: | :------: | :-----: |
| Members                     |  ✓   |    ✓     |    ✓    |
| File upload size            |      |    ✓     |    ✓    |
| File upload volume          |  ✓   |    ✓     |    ✓    |
| Issues (excluding Archive)  |  ✓   |          |    ✓    |
| Issues, projects and cycles |  ✓   |          |    ✓    |
| Integrations                |      |    ✓     |    ✓    |
| API and Webhook access      |      |    ✓     |    ✓    |

## 크기·간격

| 항목           | 데스크톱                                                                 | 모바일                                                     |
| -------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 앞 섹션과 간격 | 160 (로고 섹션 끝 3303 → 3463)                                           | 108 (3307.5 → 3416)                                        |
| 작은 제목      | Inter 16/24, Primary 500                                                 | 같음                                                       |
| 제목           | SF Pro Medium 36/52 (`text-4xl/medium`), 폭 623, 회색 부분은 둘째 줄     | SF Pro Medium 24/38 (`text-2xl/medium`), 회색 부분 이어 씀 |
| 머리 ↔ 표/카드 | 108                                                                      | 56                                                         |
| 표             | 폭 1284, 4열 각 25%                                                      | —                                                          |
| 플랜 머리 칸   | 높이 약 203, 안쪽 8, 이름 ↔ 설명 8, 설명 ↔ 버튼 22                       | —                                                          |
| 플랜 이름      | SF Pro Medium 24/38, Gray 700. Premium 옆 "Plus" 태그 (8 띄움)           | 같음                                                       |
| Plus 태그      | 안쪽 4/6, 반경 4, Primary 300 배경, Inter SemiBold 12/16, Secondary 900  | 같음                                                       |
| 플랜 설명      | Inter 14/22, Gray 500, 가운데                                            | 같음                                                       |
| 버튼           | 꽉 찬 폭, 높이 54, 안쪽 15/25, 반경 4, 16/24 (`button--lg`)              | 같음                                                       |
| 기능 줄        | 높이 54, 안쪽 16/24, Inter 14/22 Gray 500. 짝수 줄 Gray 100 배경, 반경 4 | —                                                          |
| 체크           | 16 × 11 그림, 칸 가운데                                                  | 16 × 11, 글과 8 띄움                                       |
| 칸 구분선      | 세로선 + 플랜 머리 아래 가로선, 1px Gray 200                             | —                                                          |
| 카드           | —                                                                        | 안쪽 20, 테두리 1px Gray 300, 반경 8, 카드 사이 24         |
| 카드 머리      | —                                                                        | 위아래 16, 아래 테두리 Gray 300, 머리 ↔ 기능 20            |
| "Features:"    | —                                                                        | Inter Medium 16/24, Gray 950, 목록과 12                    |
| 카드 기능 목록 | —                                                                        | 항목 사이 16, Inter 14/22 Gray 500                         |

## 색

| 용도                     | 라이트                                     | 다크                                                                     |
| ------------------------ | ------------------------------------------ | ------------------------------------------------------------------------ |
| 제목                     | Secondary 950                              | Secondary 50                                                             |
| 제목 회색 부분           | Gray 500                                   | Gray 400                                                                 |
| 플랜 이름                | Gray 700                                   | Gray 50                                                                  |
| 설명·기능 이름·카드 목록 | Gray 500                                   | Gray 400                                                                 |
| 체크, "Features:"        | Gray 950                                   | Gray 50                                                                  |
| 칸 구분선                | Gray 200 `#E5E7EB`                         | Gray 800                                                                 |
| 짝수 줄 배경             | Gray 100 `#F3F4F6`                         | Gray 900                                                                 |
| 카드 테두리              | Gray 300                                   | 다크 모바일 미확인 → Gray 700 (`--color-border`, 사용자 확인 2026-12-08) |
| 버튼, Plus 태그          | Primary 300 / Secondary 900 (두 테마 같음) | 같음                                                                     |

⚠ 명도 대비

- 라이트 짝수 줄 기능 이름 Gray 500 / Gray 100 = **4.39:1** (14px라 4.5 필요, 조금 모자람) → **시안 색 유지** (사용자 결정, 2026-12-08)
- 흰 줄 Gray 500 / 흰색 = 4.83:1, 다크 Gray 400 / Gray 900 = 6.99:1 (통과)

## 시안 차이·결정

- 모바일 Standard 카드에 "File upload size"가 빠져 있다(데스크톱 표에는 ✓) → **표 기준으로 카드에 추가** (사용자 확인, 2026-12-08)
- 다크 데스크톱: 짝수 줄의 체크가 배경에 가려 거의 안 보인다(시안 실수로 보임). 데이터는 라이트와 같다 → 체크를 글자색으로 보이게 한다
- 숨긴 레이어 "Ramp / Control spend…"(투명도 0)는 쓰지 않는다
- 오타: "Upgrade to premim plan" → **premium**, 데스크톱 Free 설명 "the free one already experience" → 모바일 문구 **"can already experience"** 사용 (동사 빠진 오타)
- 플랜 머리 칸은 표 머리 두 줄로 나눈다: 1줄 `<th scope="col">` 플랜 이름, 2줄 `<td>` 설명 + 버튼.
  버린 방법: 한 `<th>` 안에 이름·설명·버튼을 모두 넣기 → 화면 읽기 프로그램이 칸마다 설명·버튼 글까지 열 제목으로 읽는다.
- 왼쪽 위 빈칸은 제목이 아니라 `<td>`로 둔다
- 체크 그림(`image 18`)은 에셋 요청 (`docs/assets-request.md` 16). 받기 전까지 CSS로 그린 체크를 쓴다
- 태블릿(768~1023)은 한 열이 약 177~240px라 버튼 글자가 줄바꿈될 수 있게 둔다
