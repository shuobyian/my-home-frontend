"""물품 아이콘(public/item-icons/<물품명>.webp)을 만든다.

물품 사진(public/images/<물품명>.webp, 예전 .jpg도 읽음)을 800px로 늘린 뒤, positions.json에 적힌
물품 가운데(cx, cy)와 크기(size)로 정사각형을 잘라 96px 원형 그림으로 저장한다.
positions.json에 없는 물품(새로 추가된 사진)은 기본 위치로 자르고 이름을 알려 준다.

사용법(저장소 루트에서):
  python3 scripts/item-icons/make_icons.py            # 전체
  python3 scripts/item-icons/make_icons.py 물품명 ...  # 일부만
"""
import json
import os
import sys
import unicodedata

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SRC = os.path.join(ROOT, "public", "images")
OUT = os.path.join(ROOT, "public", "item-icons")
SIZE = 96
# 물품은 대개 사진 가운데보다 조금 위, 작업대 위에 놓여 있다
DEFAULT = (400, 270, 240)


def nfc(s):
    # macOS 파일 이름은 한글이 풀어 쓴 형태(NFD)라 서버 물품명(NFC)과 맞춘다
    return unicodedata.normalize("NFC", s)


def make_icon(path, cx, cy, size):
    im = Image.open(path).convert("RGB").resize((800, 800))
    box = (int(cx - size / 2), int(cy - size / 2), int(cx + size / 2), int(cy + size / 2))
    # 4배로 크게 그려 줄이면 원 테두리가 매끄럽다
    crop = im.crop(box).resize((SIZE * 4, SIZE * 4), Image.LANCZOS)
    mask = Image.new("L", crop.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, crop.width - 1, crop.height - 1), fill=255)
    crop.putalpha(mask)
    return crop.resize((SIZE, SIZE), Image.LANCZOS)


def main():
    positions = {nfc(k): v for k, v in json.load(open(os.path.join(HERE, "positions.json"))).items()}
    only = {nfc(n) for n in sys.argv[1:]}
    os.makedirs(OUT, exist_ok=True)
    missing = []
    for f in sorted(os.listdir(SRC)):
        name, ext = os.path.splitext(f)
        if ext not in (".webp", ".jpg"):
            continue
        name = nfc(name)
        if only and name not in only:
            continue
        if name not in positions:
            missing.append(name)
        cx, cy, size = positions.get(name, DEFAULT)
        # 화면에서 20px로 줄여 보여 주므로 손실 압축(quality 85)으로 용량을 줄인다
        make_icon(os.path.join(SRC, f), cx, cy, size).save(os.path.join(OUT, name + ".webp"), quality=85, method=6)
    if missing:
        print("positions.json에 없어 기본 위치로 자른 물품(grid.py로 위치를 정해 넣으세요):")
        for n in missing:
            print("  " + n)


if __name__ == "__main__":
    main()
