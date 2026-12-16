# 물품 아이콘 만들기

상세 창 **필요 재료** 태그 왼쪽의 작은 물품 그림(`public/item-icons/<물품명>.webp`)을 만드는 스크립트입니다.
물품 사진(`public/images/<물품명>.webp`)에서 물품 부분을 정사각형으로 잘라 96px 원형 WebP 그림으로 저장합니다.

## 준비

Python 3과 Pillow가 필요합니다.

```bash
python3 -m pip install Pillow
```

## 파일

| 파일             | 하는 일                                                                       |
| ---------------- | ----------------------------------------------------------------------------- |
| `positions.json` | 물품별 자를 자리 `[cx, cy, size]` (사진을 800px로 늘린 좌표의 가운데와 한 변) |
| `make_icons.py`  | `positions.json`대로 잘라 `public/item-icons`에 저장                          |
| `grid.py`        | 사진에 좌표 격자를 그려 `grid.png`로 저장. 위치를 눈으로 정할 때 씀           |
| `sheet.py`       | 만든 아이콘 전체 모아보기(`sheet-*.png`, 번호별 물품명 `sheet-index.txt`)     |

## 새 물품 사진을 추가했을 때

1. 사진을 `public/images/<물품명>.webp`로 넣습니다(JPG도 읽지만, 앱은 `.webp` 주소를 씁니다).
2. 격자를 그려 물품 위치를 읽습니다.
   ```bash
   python3 scripts/item-icons/grid.py "물품명"
   ```
   `scripts/item-icons/grid.png`에서 물품의 왼쪽·오른쪽·위·아래 끝 좌표를 읽어
   `cx = (왼쪽 + 오른쪽) / 2`, `cy = (위 + 아래) / 2`, `size` = 긴 변의 1.1~1.3배로 정합니다.
3. `positions.json`에 `"물품명": [cx, cy, size]`를 추가합니다.
4. 그 물품만 다시 만들고 모아보기로 확인합니다.
   ```bash
   python3 scripts/item-icons/make_icons.py "물품명"
   python3 scripts/item-icons/sheet.py
   ```

`positions.json`에 없는 물품은 기본 위치(`[400, 270, 240]`)로 자르고, 실행 끝에 그 물품명을 알려 줍니다.

## 지금 위치값을 정한 방법

- 대부분(707개)은 macOS Vision으로 물품을 따낸 뒤, 같은 작업대 사진들로 만든 '빈 작업대'와의 차이로
  작업대를 지워 얻은 **물품만의 범위**의 가운데·크기(긴 변의 1.12배)입니다.
- 장면이 사진마다 달라 작업대를 지우지 못한 69개(포포레스랜드·애니멀 포포레스·러블리 테일 랜드 등)는
  `grid.py`와 같은 격자를 보고 직접 정했습니다.

물품 사진이 없는 물품은 아이콘이 없고, 화면에서는 기본 그림(`PictureIcon`)이 보입니다.
