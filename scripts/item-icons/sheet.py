"""만든 아이콘을 한눈에 확인하는 모아보기(140개씩)를 만든다.

사용법(저장소 루트에서):
  python3 scripts/item-icons/sheet.py   # → scripts/item-icons/sheet-0.png, sheet-1.png, ...
"""
import os
import unicodedata

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ICONS = os.path.join(os.path.dirname(os.path.dirname(HERE)), "public", "item-icons")
COLS, ROWS, CELL = 14, 10, 100


def main():
    names = sorted(
        {unicodedata.normalize("NFC", os.path.splitext(f)[0]) for f in os.listdir(ICONS) if f.endswith((".webp", ".png"))}
    )
    per = COLS * ROWS
    for p in range(0, len(names), per):
        sheet = Image.new("RGB", (COLS * CELL, ROWS * CELL), (232, 226, 240))
        d = ImageDraw.Draw(sheet)
        for k, name in enumerate(names[p:p + per]):
            x, y = (k % COLS) * CELL, (k // COLS) * CELL
            path = os.path.join(ICONS, name + ".webp")
            icon = Image.open(path if os.path.exists(path) else os.path.join(ICONS, name + ".png"))
            sheet.paste(icon, (x + 2, y + 2), icon)
            d.text((x + 2, y), str(p + k), fill=(80, 60, 120))
        sheet.save(os.path.join(HERE, f"sheet-{p // per}.png"))
    # 번호로 물품명을 찾을 수 있게 목록을 같이 남긴다
    with open(os.path.join(HERE, "sheet-index.txt"), "w") as f:
        f.write("".join(f"{i}\t{n}\n" for i, n in enumerate(names)))


if __name__ == "__main__":
    main()
