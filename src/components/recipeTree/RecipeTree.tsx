import { useImageSrc } from "@/components/common/useImageSrc";
import { ResultDetail } from "@/components/result/ResultDetail";
import { ActualPrices } from "@/domain/basicMaterial";
import { OwnedCounts } from "@/domain/inventory";
import { childNodes, RecipeNode } from "@/domain/recipeTree";
import { formatNumber } from "@/lib/format";
import { getItemIconUrl, getMaterialImageUrl } from "@/lib/image";
import { Product } from "@/types/product";
import { Result } from "@/types/result";
import {
  BottomSheet,
  breakpoints,
  Button,
  ChevronRightIcon,
  MinusIcon,
  PictureIcon,
  PlusIcon,
  Text,
  useMediaQuery,
} from "@/ui";
import {
  MouseEvent,
  useCallback,
  PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { styles } from "./RecipeTree.styles";

interface RecipeTreeProps {
  roots: readonly RecipeNode[];
  index: ReadonlyMap<string, Product>;
  // 물품 이름별 서버 계산 결과. 물품 그림 팝오버에 홈 상세와 같은 내용(ResultDetail)으로 보여 준다
  resultsByName: ReadonlyMap<string, Result>;
  // 홈 상세와 같이 보유 재료(부족 표시)와 실제 시세 열을 더한다
  owned?: OwnedCounts;
  actualPrices?: ActualPrices;
}

// 그림에 올린 물품과 그 그림의 화면 위치
interface HoverTarget {
  name: string;
  rect: DOMRect;
}

interface View {
  x: number;
  y: number;
  scale: number;
}

// 맵 내용과 창 가장자리 사이의 여백
const EDGE = 16;
const START: View = { x: EDGE, y: EDGE, scale: 1 };
const MIN_SCALE = 0.3;
const MAX_SCALE = 2;
// 이만큼(px) 움직여야 드래그로 본다. 그보다 적으면 칸 클릭이다
const DRAG_THRESHOLD = 4;
const DOUBLE_CLICK_WAIT = 250;
// 이보다 좁은 화면은 팝오버가 너무 커서, 그림을 누르면 바텀시트로 보여 준다
const SHEET_QUERY = `(max-width: ${parseInt(breakpoints.tablet) - 1}px)`;

const clampScale = (scale: number) =>
  Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

// (px, py) 지점을 고정한 채 배율을 바꾼다
const zoomAt = (view: View, factor: number, px: number, py: number): View => {
  const scale = clampScale(view.scale * factor);
  const k = scale / view.scale;
  return { scale, x: px - (px - view.x) * k, y: py - (py - view.y) * k };
};

// 맵이 끝없이 밀려나지 않게 한다. 내용의 왼쪽·위 끝은 창 가장자리(EDGE) 안으로,
// 오른쪽·아래 끝은 반대쪽 가장자리 밖으로 들어오지 않는다. 내용이 창보다 작으면 왼쪽·위에 붙는다
function clampView(
  view: View,
  viewport: HTMLElement | null,
  content: HTMLElement | null
): View {
  if (!viewport || !content) return view;
  // offset 크기는 transform의 영향을 받지 않아 배율을 곱한다
  const bound = (pos: number, viewSize: number, contentSize: number) =>
    Math.min(EDGE, Math.max(pos, viewSize - contentSize * view.scale - EDGE));
  return {
    ...view,
    x: bound(view.x, viewport.clientWidth, content.offsetWidth),
    y: bound(view.y, viewport.clientHeight, content.offsetHeight),
  };
}

// 물품 → 하위 물품 → 기초 재료로 오른쪽으로 뻗는 맵.
// 드래그·휠로 옮기고, Ctrl+휠(트랙패드 핀치)·버튼으로 확대한다. 물품 칸을 누르면 펼친다.
export function RecipeTree({
  roots,
  index,
  resultsByName,
  owned,
  actualPrices,
}: RecipeTreeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState(START);
  const dragRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  // 드래그를 끝낸 직후의 클릭은 칸을 펼치지 않는다
  const suppressClickRef = useRef(false);
  // 사진을 띄울 물품. 맵이 움직이면 그림 위치가 바뀌므로 닫는다
  const [hover, setHover] = useState<HoverTarget>();
  // 그림에서 팝오버로 마우스를 옮기는 동안 닫히지 않도록 조금 늦게 닫는다
  const hideTimerRef = useRef<number>(undefined);
  // 열거나 닫은 칸이 누르기 전과 같은 자리에 오도록 맵을 옮긴다.
  // 펼치면 칸이 자식들 가운데로 옮겨지고, 닫으면 맵이 줄어 빈 곳만 보일 수 있어서다
  const keepNodeInPlace = useCallback((el: HTMLElement, before: DOMRect) => {
    const now = el.getBoundingClientRect();
    setView((v) =>
      clampView(
        {
          ...v,
          x: v.x + before.left - now.left,
          y: v.y + before.top - now.top,
        },
        viewportRef.current,
        contentRef.current
      )
    );
  }, []);

  const sheetMode = useMediaQuery(SHEET_QUERY);
  // 바텀시트로 보고 있는 물품 이름
  const [sheetName, setSheetName] = useState<string>();

  const hoverThumb = (target?: HoverTarget) => {
    window.clearTimeout(hideTimerRef.current);
    // 좁은 화면은 팝오버 대신 눌러서 바텀시트로 본다(터치 탭도 pointerenter·focus를 일으킨다)
    if (sheetMode) return;
    if (target) setHover(target);
    else
      hideTimerRef.current = window.setTimeout(
        () => setHover(undefined),
        HIDE_DELAY
      );
  };
  useEffect(() => () => window.clearTimeout(hideTimerRef.current), []);

  // 휠은 맵을 옮기고, Ctrl+휠(트랙패드 핀치)은 확대한다.
  // React의 onWheel은 passive라 페이지 스크롤·확대를 막을 수 없어 직접 붙인다
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setHover(undefined);
      if (e.ctrlKey) {
        const rect = el.getBoundingClientRect();
        const factor = Math.exp(-e.deltaY * 0.01);
        setView((v) =>
          clampView(
            zoomAt(v, factor, e.clientX - rect.left, e.clientY - rect.top),
            el,
            contentRef.current
          )
        );
      } else {
        setView((v) =>
          clampView(
            { ...v, x: v.x - e.deltaX, y: v.y - e.deltaY },
            el,
            contentRef.current
          )
        );
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomCenter = (factor: number) => {
    const el = viewportRef.current;
    if (!el) return;
    setHover(undefined);
    setView((v) =>
      clampView(
        zoomAt(v, factor, el.clientWidth / 2, el.clientHeight / 2),
        el,
        contentRef.current
      )
    );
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
      setHover(undefined);
    }
    d.x = e.clientX;
    d.y = e.clientY;
    setView((v) =>
      clampView(
        { ...v, x: v.x + dx, y: v.y + dy },
        viewportRef.current,
        contentRef.current
      )
    );
  };

  const handlePointerEnd = () => {
    suppressClickRef.current = dragRef.current?.moved ?? false;
    dragRef.current = null;
  };

  return (
    <>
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
          ref={contentRef}
          css={styles.content}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
        >
          <div css={styles.roots}>
            {roots.map((node) => (
              <Branch
                key={node.name}
                node={node}
                index={index}
                onHover={hoverThumb}
                onOpen={sheetMode ? setSheetName : undefined}
                onToggled={keepNodeInPlace}
                root
              />
            ))}
          </div>
        </div>
      </div>
      <BottomSheet
        open={sheetName !== undefined}
        title={sheetName}
        onClose={() => setSheetName(undefined)}
      >
        {sheetName !== undefined && (
          <ProductDetail
            result={resultsByName.get(sheetName)}
            owned={owned}
            actualPrices={actualPrices}
          />
        )}
      </BottomSheet>
      {!sheetMode && hover && (
        <ProductPopover
          {...hover}
          result={resultsByName.get(hover.name)}
          owned={owned}
          actualPrices={actualPrices}
          onPointerEnter={() => window.clearTimeout(hideTimerRef.current)}
          onPointerLeave={() => setHover(undefined)}
        />
      )}
    </>
  );
}

interface BranchProps {
  node: RecipeNode;
  index: ReadonlyMap<string, Product>;
  onHover: (target?: HoverTarget) => void;
  // 좁은 화면에서 물품 그림을 누르면 부른다(바텀시트). 없으면 누르기는 아무 일도 하지 않는다
  onOpen?: (name: string) => void;
  // 열거나 닫은 뒤 이 칸과 누르기 전 위치를 넘겨, 칸이 제자리에 있게 한다
  onToggled: (node: HTMLElement, before: DOMRect) => void;
  // 맨 위 칸. 더블클릭하면 아래를 끝까지 펼친다
  root?: boolean;
  // 처음 그릴 때 이 칸과 그 아래를 모두 펼친다(맨 위 칸 더블클릭)
  expandAll?: boolean;
}

function Branch({
  node,
  index,
  onHover,
  onOpen,
  onToggled,
  root,
  expandAll,
}: BranchProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  // 연 칸의 자식만 그린다. 전체를 미리 펼치면 깊은 레시피에서 칸 수가 크게 늘어난다
  const [open, setOpen] = useState(!!expandAll);
  // 자식도 모두 펼친 채로 그릴지. 한 번 클릭으로 접었다 열면 평소처럼 한 단계만 펼친다
  const [expandChildren, setExpandChildren] = useState(!!expandAll);
  // 더블클릭할 때마다 자식을 새로 그려, 이미 열려 있던 자식도 끝까지 펼친다
  const [expandRun, setExpandRun] = useState(0);
  // 누를 때마다 늘려, 다시 그려진 뒤 칸을 누르기 전 자리로 맞춘다
  const [toggleRun, setToggleRun] = useState(0);
  const beforeRef = useRef<DOMRect>(undefined);
  const markToggled = () => {
    beforeRef.current = nodeRef.current?.getBoundingClientRect();
    setToggleRun((n) => n + 1);
  };
  const clickTimerRef = useRef<number>(undefined);
  const expandable = node.kind === "product";

  // 열고 닫은 칸이 그려진 뒤(크기가 정해진 뒤) 위치를 잰다
  useLayoutEffect(() => {
    if (toggleRun > 0 && nodeRef.current && beforeRef.current)
      onToggled(nodeRef.current, beforeRef.current);
  }, [toggleRun, onToggled]);

  const toggle = () => {
    setOpen((o) => !o);
    setExpandChildren(false);
    markToggled();
  };
  // 맨 위 칸은 열리면 펼친 자식들의 가운데로 옮겨져, 두 번째 클릭이 다른 곳에 떨어진다.
  // 그래서 한 번 클릭은 더블클릭인지 볼 동안 기다렸다가 연다(키보드 클릭은 바로)
  const handleClick = (e: MouseEvent) => {
    window.clearTimeout(clickTimerRef.current);
    if (!root || e.detail === 0) return toggle();
    if (e.detail === 1) {
      clickTimerRef.current = window.setTimeout(toggle, DOUBLE_CLICK_WAIT);
      return;
    }
    // 더블클릭: 아래를 끝까지 펼친다. 이미 열린 자식도 새로 그려 펼친다(순환 칸은 펼칠 수 없다)
    setOpen(true);
    setExpandChildren(true);
    setExpandRun((n) => n + 1);
    markToggled();
  };

  return (
    <div css={styles.branch}>
      <div
        ref={nodeRef}
        css={[
          styles.node,
          expandable && styles.product,
          expandable && open && styles.productOpen,
          node.kind === "basic" && styles.basic,
          (node.kind === "missing" || node.kind === "cycle") && styles.problem,
        ]}
      >
        <Thumb node={node} onHover={onHover} onOpen={onOpen} />
        {expandable ? (
          <button
            type='button'
            css={styles.toggle}
            aria-expanded={open}
            onClick={handleClick}
          >
            <Label node={node} />
            <span css={[styles.chevron, open && styles.chevronOpen]}>
              <ChevronRightIcon />
            </span>
          </button>
        ) : (
          <Label node={node} />
        )}
      </div>
      {expandable && open && (
        <div css={styles.children}>
          {childNodes(node, index).map((child) => (
            <div key={`${child.name}:${expandRun}`} css={styles.child}>
              <Branch
                node={child}
                index={index}
                onHover={onHover}
                onOpen={onOpen}
                onToggled={onToggled}
                expandAll={expandChildren}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 칸 왼쪽의 작은 그림. 물품 그림에 올리거나 포커스하면 사진을 옆에 띄운다(기초 재료는 그림만).
// 그림이 없으면 기초 재료 표와 같은 기본 그림(PictureIcon)을 같은 크기로 보여 준다
function Thumb({
  node,
  onHover,
  onOpen,
}: {
  node: RecipeNode;
  onHover: (target?: HoverTarget) => void;
  onOpen?: (name: string) => void;
}) {
  const basic = node.kind === "basic";
  const { src, failed, onError } = useImageSrc(
    basic ? getMaterialImageUrl(node.name) : getItemIconUrl(node.name)
  );
  const img = failed ? (
    <span aria-hidden='true' css={[styles.icon, styles.fallback]}>
      <PictureIcon />
    </span>
  ) : (
    <img
      src={src}
      alt=''
      width={20}
      height={20}
      loading='lazy'
      draggable={false}
      css={styles.icon}
      onError={onError}
    />
  );
  if (basic) return img;
  // 아이콘이 없어도 물품 사진은 있을 수 있어 기본 그림에도 띄운다.
  // 키보드·터치로도 보도록 포커스할 수 있는 버튼으로 둔다
  const show = (el: HTMLElement) =>
    onHover({ name: node.name, rect: el.getBoundingClientRect() });
  const hide = () => onHover(undefined);
  return (
    <button
      type='button'
      css={styles.thumb}
      aria-label={`${node.name} 사진 보기`}
      onPointerEnter={(e) => show(e.currentTarget)}
      onPointerLeave={hide}
      onFocus={(e) => show(e.currentTarget)}
      onBlur={hide}
      onClick={() => onOpen?.(node.name)}
    >
      {img}
    </button>
  );
}

const NOTES: Partial<Record<RecipeNode["kind"], string>> = {
  missing: "물품 없음",
  cycle: "순환 — 위쪽에 같은 물품이 있어 펼치지 않습니다",
};

function Label({ node }: { node: RecipeNode }) {
  const note = NOTES[node.kind];
  return (
    <>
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

const POPOVER_GAP = 8;
// 그림에서 벗어난 뒤 이 시간(ms) 안에 팝오버에 들어가면 닫지 않는다
const HIDE_DELAY = 150;

// 그림 오른쪽에 홈 상세와 같은 물품 상세(ResultDetail)를 띄우고, 오른쪽에 자리가 없으면 왼쪽에 띄운다.
// 위아래는 화면 안으로 맞추고, 화면보다 길면 팝오버 안에서 스크롤한다. 사진을 불러오면 크기가 바뀌어 실제 크기를 재며 다시 놓는다.
// 맵 내용은 transform이 걸려 있어 position: fixed가 화면 기준이 되도록 body에 그린다
interface ProductPopoverProps extends HoverTarget {
  result?: Result;
  owned?: OwnedCounts;
  actualPrices?: ActualPrices;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}

function ProductPopover({
  name,
  rect,
  result,
  owned,
  actualPrices,
  onPointerEnter,
  onPointerLeave,
}: ProductPopoverProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const { width, height } = el.getBoundingClientRect();
      const fitsRight = rect.right + POPOVER_GAP + width <= window.innerWidth;
      const left = fitsRight
        ? rect.right + POPOVER_GAP
        : Math.max(POPOVER_GAP, rect.left - POPOVER_GAP - width);
      const top = Math.max(
        POPOVER_GAP,
        Math.min(
          rect.top + rect.height / 2 - height / 2,
          window.innerHeight - height - POPOVER_GAP
        )
      );
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => observer.disconnect();
  }, [rect]);

  return createPortal(
    <div
      ref={ref}
      role='tooltip'
      css={styles.popover}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <Text strong>{name}</Text>
      <ProductDetail
        result={result}
        owned={owned}
        actualPrices={actualPrices}
      />
    </div>,
    document.body
  );
}

// 팝오버·바텀시트 내용. 홈 상세 모달과 같은 ResultDetail이다
function ProductDetail({
  result,
  owned,
  actualPrices,
}: {
  result?: Result;
  owned?: OwnedCounts;
  actualPrices?: ActualPrices;
}) {
  return result ? (
    <ResultDetail result={result} owned={owned} actualPrices={actualPrices} />
  ) : (
    <Text tone='secondary'>계산된 결과가 없습니다</Text>
  );
}
