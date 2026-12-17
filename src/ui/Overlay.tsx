import type { SerializedStyles } from "@emotion/react";
import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "./icons";
import { styles } from "./Overlay.styles";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// 여러 겹이 열려도 body 스크롤은 한 번만 잠그고, 마지막 겹이 닫힐 때 푼다
let lockCount = 0;
// 열린 겹의 패널(나중에 열린 것이 뒤). Esc·Tab은 맨 위 겹만 처리한다.
const layers: HTMLElement[] = [];

function lockScroll() {
  const { style } = document.body;
  if (lockCount++ === 0) {
    // 스크롤바가 사라지며 화면이 밀리지 않게 그 폭만큼 채운다
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    style.overflow = "hidden";
    style.paddingRight = `${scrollbarWidth}px`;
  }
  return () => {
    if (--lockCount === 0) {
      style.overflow = "";
      style.paddingRight = "";
    }
  };
}

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  // 대화상자 이름이 되는 제목 요소의 id
  labelledBy: string;
  // false면 Esc·바깥 클릭으로 닫히지 않는다
  dismissible?: boolean;
  // 없으면 패널 스타일이 폭을 정한다(바텀시트는 화면 폭)
  width?: number;
  maskCss?: SerializedStyles;
  panelCss: SerializedStyles;
  // 닫힐 때 패널이 사라지는 모양(Web Animations 키프레임). 마스크는 늘 흐려지며 사라진다
  panelExit?: Keyframe[];
  children: ReactNode;
}

const EXIT_MS = 160;

// 닫힌 겹의 마지막 모습을 복제해 사라지는 애니메이션만 보여 주고 지운다.
// 실제 겹은 곧바로 언마운트되므로 포커스 복원·스크롤 잠금은 그대로이고, 닫히며 비워진 내용(예: 상세 결과)도 남는다
function playExit(mask: HTMLElement, panelExit: Keyframe[] | undefined) {
  const reduce = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reduce || typeof mask.animate !== "function") return;
  const { scrollTop } = mask;
  const ghost = mask.cloneNode(true) as HTMLElement;
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  ghost.style.pointerEvents = "none";
  // 복제본이 붙을 때 열림 애니메이션이 다시 돌지 않게 끈다
  ghost.style.animation = "none";
  const panel = ghost.firstElementChild as HTMLElement | null;
  if (panel) panel.style.animation = "none";
  ghost.querySelector("[role='dialog']")?.removeAttribute("role");
  document.body.appendChild(ghost);
  ghost.scrollTop = scrollTop;

  const timing = {
    duration: EXIT_MS,
    easing: "ease-in",
    fill: "forwards",
  } as const;
  ghost.animate([{ opacity: 1 }, { opacity: 0 }], timing);
  if (panelExit && panel) panel.animate(panelExit, timing);
  window.setTimeout(() => ghost.remove(), EXIT_MS);
}

// Modal·Drawer·BottomSheet의 바탕: 마스크, 포커스 가두기·복원, 스크롤 잠금. 닫히면 언마운트한다.
export function Overlay({ open, ...props }: OverlayProps) {
  return open ? createPortal(<Layer {...props} />, document.body) : null;
}

function Layer({
  onClose,
  labelledBy,
  dismissible = true,
  width,
  maskCss,
  panelCss,
  panelExit,
  children,
}: Omit<OverlayProps, "open">) {
  const maskRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedMaskRef = useRef(false);
  // 렌더 때 잡아야 autoFocus 자식이 포커스를 가져가기 전의 요소가 남는다
  const [returnFocus] = useState(() => document.activeElement);

  useLayoutEffect(lockScroll, []);

  useLayoutEffect(() => {
    const mask = maskRef.current;
    return () => {
      // StrictMode의 가짜 언마운트는 DOM이 남아 있으므로 실제로 떨어졌을 때만 보여 준다
      queueMicrotask(() => {
        if (mask && !mask.isConnected) playExit(mask, panelExit);
      });
    };
  }, [panelExit]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    // Tab만 가둬서는 브라우저가 패널 밖으로 보낸 포커스(Safari의 Tab, 주소창을 거쳐 돌아옴)를 못 막는다.
    // 막 열리는 겹은 아직 layers에 없으므로 그 안의 autoFocus는 그대로 둔다.
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (layers[layers.length - 1] !== panel) return;
      if (!(target instanceof Element) || panel.contains(target)) return;
      const dialog = target.closest<HTMLElement>("[role='dialog']");
      if (dialog && !layers.includes(dialog)) return;
      panel.focus();
    };
    layers.push(panel);
    document.addEventListener("focusin", handleFocusIn);
    if (!panel.contains(document.activeElement)) panel.focus();
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      layers.splice(layers.indexOf(panel), 1);
      // StrictMode의 가짜 언마운트는 DOM이 남아 있으므로 포커스를 옮기지 않는다
      if (
        !panel.isConnected &&
        returnFocus instanceof HTMLElement &&
        returnFocus.isConnected
      ) {
        returnFocus.focus();
      }
    };
  }, [returnFocus]);

  // 포커스가 패널 밖(지워진 버튼 자리의 body 등)에 있어도 동작하도록 document에서 받는다
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // 위 겹이 처리한 키다. 위 겹이 이 키로 곧바로 닫히면 아래 겹이 맨 위가 되므로 여기서 거른다
      // (리렌더로 아래 겹의 리스너가 위 겹보다 뒤에 다시 붙은 경우).
      if (event.defaultPrevented) return;
      const panel = layers[layers.length - 1];
      if (!panel || panel !== panelRef.current) return;
      if (event.key === "Escape") {
        event.preventDefault();
        if (dismissible) onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const items = panel.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const active = document.activeElement;
      const outside = !panel.contains(active);
      const wrapTo = event.shiftKey
        ? (outside || active === first || active === panel) && last
        : (outside || active === last) && first;
      if (wrapTo) {
        event.preventDefault();
        wrapTo.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [dismissible, onClose]);

  return (
    // 바깥 클릭은 마우스 편의 기능이다. 키보드는 Esc와 닫기 버튼으로 닫는다.
    // eslint-disable-next-line jsx-a11y-x/click-events-have-key-events, jsx-a11y-x/no-static-element-interactions
    <div
      ref={maskRef}
      css={[styles.mask, maskCss]}
      onMouseDown={(event) => {
        // 대화상자 안에서 누르고 밖에서 놓은 경우는 바깥 클릭으로 보지 않는다
        pressedMaskRef.current = event.target === event.currentTarget;
        // 마스크를 눌러도 포커스가 대화상자 밖으로 빠지지 않게 한다
        if (pressedMaskRef.current) event.preventDefault();
      }}
      onClick={(event) => {
        if (
          dismissible &&
          pressedMaskRef.current &&
          event.target === event.currentTarget
        ) {
          onClose();
        }
        pressedMaskRef.current = false;
      }}
    >
      <div
        ref={panelRef}
        role='dialog'
        aria-modal='true'
        aria-labelledby={labelledBy}
        tabIndex={-1}
        css={[styles.panel, panelCss]}
        style={width === undefined ? undefined : { width }}
      >
        {children}
      </div>
    </div>
  );
}

export function CloseButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type='button'
      css={styles.close}
      aria-label='닫기'
      disabled={disabled}
      onClick={onClick}
    >
      <CloseIcon />
    </button>
  );
}
