"""물품 사진에 좌표 격자를 그려, positions.json에 넣을 가운데·크기를 눈으로 정하게 돕는다.

사진을 800px로 늘린 좌표계로, 50px마다 선(100px마다 진한 선과 숫자)을 긋는다.
물품의 왼쪽·오른쪽·위·아래 끝을 읽어 cx=(좌+우)/2, cy=(위+아래)/2,
size=긴 변보다 조금 크게(보통 1.1~1.3배) 정하면 된다.

사용법(저장소 루트에서):
  python3 scripts/item-icons/grid.py 물품명 [...]   # → scripts/item-icons/grid.png
"""
import os
import sys

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(os.path.dirname(os.path.dirname(HERE)), "public", "images")
TILE = 400


def main():
    names = sys.argv[1:]
    if not names:
        sys.exit("물품명을 하나 이상 주세요")
    sheet = Image.new("RGB", (TILE * len(names), TILE), "white")
    for i, name in enumerate(names):
        path = os.path.join(SRC, name + ".webp")
        if not os.path.exists(path):
            path = os.path.join(SRC, name + ".jpg")
        im = Image.open(path).convert("RGB").resize((800, 800))
        d = ImageDraw.Draw(im)
        for v in range(0, 800, 50):
            strong = v % 100 == 0
            d.line((v, 0, v, 800), fill=(255, 0, 0) if strong else (255, 160, 160), width=2 if strong else 1)
            d.line((0, v, 800, v), fill=(0, 200, 255) if strong else (160, 230, 255), width=2 if strong else 1)
            if strong:
                d.text((v + 3, 785), str(v), fill="red")
                d.text((3, v + 3), str(v), fill=(0, 200, 255))
        # 물품이 있는 위쪽 가운데(100~700, 0~600)만 크게 보여 준다
        sheet.paste(im.crop((100, 0, 700, 600)).resize((TILE, TILE)), (i * TILE, 0))
    out = os.path.join(HERE, "grid.png")
    sheet.save(out)
    print(out)


if __name__ == "__main__":
    main()
