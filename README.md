# P-board — Mood Board

패션 무드보드 웹페이지. 첫 번째 주제: **Mini Pochette** (미니 파우치 백).

- `index.html` 하나로 동작합니다 (외부 이미지 없음, 일러스트는 SVG/CSS로 직접 그림).
- 로컬에서 보기: `index.html`을 브라우저로 열기.
- 가격 자동 갱신: 매일 09:17(KST) GitHub Actions가 `scripts/fetch_price.py`로 공식 페이지 가격을 읽어 `assets/price.json`에 넣고 재배포합니다. 읽기 실패 시 "공식 사이트에서 확인" 링크가 표시됩니다.
- 자동 배포: `main` 브랜치에 push하면 GitHub Actions가 GitHub Pages로 자동 배포합니다.
  (최초 1회: 저장소 Settings → Pages → Source 를 **GitHub Actions** 로 설정)

## 메뉴 / 새 무드보드 추가
- 오른쪽 위 **Menu** 버튼 → 오른쪽 절반 슬라이드 메뉴 (위: 현재 보드의 섹션, 아래: 무드보드 Vol 목록)
- 섹션 메뉴: 페이지 안 요소에 `data-menu="이름"` 만 붙이면 자동으로 메뉴에 나타납니다.
- 새 무드보드: `boards/vol02.html` 같은 페이지를 만들고 `assets/boards.js` 에 한 줄 추가.
  새 페이지에는 `<link rel="stylesheet" href="../assets/menu.css">` 와
  `<script src="../assets/boards.js"></script><script src="../assets/menu.js"></script>` 를 넣으면 됩니다.

## 무드보드 목록
| Vol | 페이지 |
|---|---|
| 01 | `index.html` — Mini Pochette |
| 02 | `boards/pochette-eva.html` — Pochette Eva |
| 03 | `boards/gucci-gg-chain-mini.html` — GG Chain Mini |

공통 레이아웃은 `assets/board.css`, 가격 표시는 `assets/price.js`(스펙 표의 `#price`에 `data-price-src="...json"`)가 담당합니다.
