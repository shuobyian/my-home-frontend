import { childNodes, RecipeNode } from "@/domain/recipeTree";
import { formatNumber } from "@/lib/format";
import { getItemIconUrl, getMaterialImageUrl } from "@/lib/image";
import { Product } from "@/types/product";
import { Button, ChevronRightIcon, MinusIcon, PlusIcon, Text } from "@/ui";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { styles } from "./RecipeTree.styles";

interface RecipeTreeProps {
  roots: readonly RecipeNode[];
  index: ReadonlyMap<string, Product>;
}

interface View {
  x: number;
  y: number;
  scale: number;
}

const START: View = { x: 16, y: 16, scale: 1 };
const MIN_SCALE = 0.3;
const MAX_SCALE = 2;
// 이만큼(px) 움직여야 드래그로 본다. 그보다 적으면 칸 클릭이다
const DRAG_THRESHOLD = 4;

const clampScale = (scale: number) =>
  Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

// (px, py) 지점을 고정한 채 배율을 바꾼다
const zoomAt = (view: View, factor: number, px: number, py: number): View => {
  const scale = clampScale(view.scale * factor);
  const k = scale / view.scale;
  return { scale, x: px - (px - view.x) * k, y: py - (py - view.y) * k };
};

// 물품 → 하위 물품 → 기초 재료로 오른쪽으로 뻗는 맵.
// 드래그·휠로 옮기고, Ctrl+휠(트랙패드 핀치)·버튼으로 확대한다. 물품 칸을 누르면 펼친다.
export function RecipeTree({ roots, index }: RecipeTreeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState(START);
  const dragRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  // 드래그를 끝낸 직후의 클릭은 칸을 펼치지 않는다
  const suppressClickRef = useRef(false);

  // React의 onWheel은 passive라 페이지 스크롤을 막을 수 없어 직접 붙인다
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) {
        const rect = el.getBoundingClientRect();
        const factor = Math.exp(-e.deltaY * 0.01);
        setView((v) =>
          zoomAt(v, factor, e.clientX - rect.left, e.clientY - rect.top)
        );
      } else {
        setView((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomCenter = (factor: number) => {
    const el = viewportRef.current;
    if (!el) return;
    setView((v) => zoomAt(v, factor, el.clientWidth / 2, el.clientHeight / 2));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    suppressClickRef.current = false;
    dragRef.current = { x: e.clientX, y: e.clientY, moved: false };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.x = e.clientX;
    d.y = e.clientY;
    setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));
  };

  const handlePointerEnd = () => {
    suppressClickRef.current = dragRef.current?.moved ?? false;
    dragRef.current = null;
  };

  return (
    <div
      ref={viewportRef}
      css={styles.viewport}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={(e) => {
        // 키보드로 누른 클릭(detail 0)은 막지 않는다
        if (suppressClickRef.current && e.detail !== 0) e.stopPropagation();
        suppressClickRef.current = false;
      }}
    >
      <div css={styles.controls}>
        <Button
          aria-label='확대'
          icon={<PlusIcon />}
          onClick={() => zoomCenter(1.2)}
        />
        <Button
          aria-label='축소'
          icon={<MinusIcon />}
          onClick={() => zoomCenter(1 / 1.2)}
        />
        <Button onClick={() => setView(START)}>처음 위치</Button>
      </div>
      <div
        css={styles.content}
        style={{
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
        }}
      >
        <div css={styles.roots}>
          {roots.map((node) => (
            <Branch key={node.name} node={node} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Branch({
  node,
  index,
}: {
  node: RecipeNode;
  index: ReadonlyMap<string, Product>;
}) {
  // 연 칸의 자식만 그린다. 전체를 미리 펼치면 깊은 레시피에서 칸 수가 크게 늘어난다
  const [open, setOpen] = useState(false);

  return (
    <div css={styles.branch}>
      {node.kind === "product" ? (
        <button
          type='button'
          css={[styles.node, styles.product, open && styles.productOpen]}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Content node={node} />
          <span css={[styles.chevron, open && styles.chevronOpen]}>
            <ChevronRightIcon />
          </span>
        </button>
      ) : (
        <div
          css={[
            styles.node,
            node.kind === "basic" ? styles.basic : styles.problem,
          ]}
        >
          <Content node={node} />
        </div>
      )}
      {open && (
        <div css={styles.children}>
          {childNodes(node, index).map((child) => (
            <div key={child.name} css={styles.child}>
              <Branch node={child} index={index} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const NOTES: Partial<Record<RecipeNode["kind"], string>> = {
  missing: "물품 없음",
  cycle: "순환 — 위쪽에 같은 물품이 있어 펼치지 않습니다",
};

function Content({ node }: { node: RecipeNode }) {
  const note = NOTES[node.kind];
  return (
    <>
      <img
        src={
          node.kind === "basic"
            ? getMaterialImageUrl(node.name)
            : getItemIconUrl(node.name)
        }
        alt=''
        width={20}
        height={20}
        loading='lazy'
        draggable={false}
        css={styles.icon}
        // 그림이 없는 물품·재료도 있어, 자리는 두고 감춘다
        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
      />
      <span>{node.name}</span>
      {node.path.length > 1 && (
        <Text tone='secondary'>
          ×{formatNumber(node.count)}
          {node.total !== node.count && ` (총 ${formatNumber(node.total)})`}
        </Text>
      )}
      {note && <Text tone='danger'>{note}</Text>}
    </>
  );
}
