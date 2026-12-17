import { getItemIconUrl } from "@/lib/image";

// 날아간 아이콘이 도착할 요소(장바구니 버튼)에 붙이는 속성
export const CART_TARGET = { "data-cart-target": "" };

const DURATION_MS = 700;
// 아이콘을 받는 데 이보다 오래 걸리면 누른 때와 어긋나 보이므로 날리지 않는다
const MAX_WAIT_MS = 400;
const SIZE = 64;

const center = (element: Element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
};

// 담은 물품의 아이콘이 누른 버튼에서 장바구니 버튼으로 포물선을 그리며 날아간다.
// 장식일 뿐이라 장바구니 버튼이 없거나, 동작 줄이기 설정이거나, 그림이 없으면 아무것도 하지 않는다.
export function flyToCart(name: string, from: Element) {
  const target = document.querySelector("[data-cart-target]");
  if (!target || typeof from.animate !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const start = center(from);
  const end = center(target);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const pressedAt = performance.now();

  const icon = new Image(SIZE, SIZE);
  icon.alt = "";
  icon.setAttribute("aria-hidden", "true");
  Object.assign(icon.style, {
    position: "fixed",
    top: `${start.y - SIZE / 2}px`,
    left: `${start.x - SIZE / 2}px`,
    zIndex: "var(--ui-z-toast)",
    pointerEvents: "none",
    border: "4px solid var(--ui-color-accent)",
    borderRadius: "50%",
    boxShadow: "var(--ui-shadow-md)",
  });
  icon.onload = () => {
    if (performance.now() - pressedAt > MAX_WAIT_MS) return;
    document.body.append(icon);
    const flight = icon.animate(
      [
        { transform: "scale(0.4)", easing: "cubic-bezier(0.2, 0.8, 0.4, 1)" },
        {
          transform: `translate(${dx * 0.25}px, ${dy * 0.25 - 90}px) scale(1.2) rotate(-12deg)`,
          offset: 0.4,
          easing: "cubic-bezier(0.5, 0, 0.8, 0.6)",
        },
        {
          transform: `translate(${dx}px, ${dy}px) scale(0.3) rotate(20deg)`,
        },
      ],
      DURATION_MS
    );
    flight.onfinish = () => icon.remove();
    flight.oncancel = () => icon.remove();
  };
  icon.src = getItemIconUrl(name);
}
