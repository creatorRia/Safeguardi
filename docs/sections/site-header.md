# 헤더 (site-header)

출처

- `get_metadata` 노드 `76:2227` (Mockup 데스크톱 라이트의 `--navbar-desktop` 인스턴스) — 위치·크기, 2026-12-07
- `get_design_context` 노드 `75:5250` (Components `--navbar-desktop`, Light/Dark 변형) — 스타일, 2026-12-07
- `get_design_context` 노드 `76:4439` (Components `--navbar-mobile`, Light/Dark 변형) — 스타일, 2026-12-07

## ⚠ 변형 이름 주의

컴포넌트 변형 이름이 데스크톱·모바일에서 **반대로** 붙어 있다.

| 변형                | 글자색   | 실제 쓰임                                    |
| ------------------- | -------- | -------------------------------------------- |
| 데스크톱 Light-mode | White    | 라이트·다크 페이지 모두 (초록 히어로 위)     |
| 데스크톱 Dark-mode  | Gray 600 | Mockup에서 안 쓰임 (밝은 배경 위용으로 보임) |
| 모바일 Dark-mode    | White    | 라이트·다크 페이지 모두 (초록 히어로 위)     |
| 모바일 Light-mode   | Gray 600 | Mockup에서 안 쓰임                           |

→ 헤더는 항상 히어로 배경 위에 있으므로 **두 테마 모두 흰 글자 변형**으로 구현한다.

## 데스크톱 (1440 × 80)

| 요소         | 값                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------- |
| 높이         | 80px                                                                                               |
| 좌우 여백    | 48px (그리드 여백 78px과 다름 — 헤더만 넓게 씀)                                                    |
| 로고         | "SafeguardI", SF Pro Display **Medium 20px**, 줄 높이 22px, White                                  |
| 메뉴         | Why Us · Featurest(→ Features로 수정) · Customers · Pricing                                        |
|              | Inter Regular 14/22, White, 간격 56px, **페이지 가로 가운데**                                      |
| 버튼 묶음    | 오른쪽, 버튼 사이 14px                                                                             |
| Request 버튼 | 높이 42, 안쪽 여백 10/20, 반경 4px, 테두리 1.5px `#E4EBDC`, 글자 `#E4EBDC` 14/22                   |
| Try a demo   | 높이 42, 안쪽 여백 10/20, 반경 4px, 배경 Primary 300 `#9FE870`, 글자 Secondary 900 `#313D2A` 14/22 |

## 모바일 (393)

| 요소      | 값                                                   |
| --------- | ---------------------------------------------------- |
| 안쪽 여백 | 위아래 20px, 좌우 **22px** (그리드 24px과 2px 차이)  |
| 높이      | 70px (20 + 아이콘 30 + 20)                           |
| 로고      | 데스크톱과 같음 (SF Pro Display Medium 20/22, White) |
| 메뉴 버튼 | 햄버거 아이콘 30 × 30, 오른쪽                        |

## 새로 확인한 토큰

- 모서리 반경 변수 `rounded-4` = 4px

## 에셋 (사용자가 직접 내보내기)

- 햄버거 아이콘 → `src/assets/icons/menu.svg` ✓
- 닫기 아이콘 → `src/assets/icons/close.svg` ✓ (배너와 같은 것 사용)
