import { getItemIconUrl } from "@/lib/image";

// 날아간 아이콘이 도착할 요소(장바구니 버튼)에 붙이는 속성
export const CART_TARGET = { "data-cart-target": "" };

const DURATION_MS = 700;
// 아이콘을 받는 데 이보다 오래 걸리면 누른 때와 어긋나 보이므로 날리지 않는다
const MAX_WAIT_MS = 400;
const SIZE = 64;

// 게임의 숫자처럼 둘레에 테를 두 겹 두른다
const NUMBER_OUTLINE = [2, 4]
  .flatMap((size, i) =>
    [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [0.7, 0.7],
      [-0.7, 0.7],
      [0.7, -0.7],
      [-0.7, -0.7],
    ].map(
      ([x, y]) =>
        `${x * size}px ${y * size}px 0 ${i === 0 ? "var(--ui-color-pop-line)" : "var(--ui-color-pop-edge)"}`
    )
  )
  .join(", ");

const center = (element: Element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
};

// 누른 자리에서 '+1'이 튀어 올랐다 사라진다
function popNumber({ x, y }: { x: number; y: number }) {
  const number = document.createElement("div");
  number.textContent = "+1";
  number.setAttribute("aria-hidden", "true");
  Object.assign(number.style, {
    position: "fixed",
    top: `${y - 52}px`,
    left: `${x + 14}px`,
    zIndex: "var(--ui-z-toast)",
    pointerEvents: "none",
    fontFamily: "var(--ui-font-family-display)",
    fontSize: "var(--ui-font-size-4xl)",
    lineHeight: "1",
    color: "var(--ui-color-pop)",
    textShadow: NUMBER_OUTLINE,
  });
  document.body.append(number);
  const pop = number.animate(
    [
      { transform: "translateY(16px) scale(0.4)", opacity: 1 },
      { transform: "translateY(-6px) scale(1.25)", opacity: 1, offset: 0.2 },
      { transform: "translateY(-10px) scale(1)", opacity: 1, offset: 0.65 },
      { transform: "translateY(-44px) scale(1)", opacity: 0 },
    ],
    { duration: 900, easing: "ease-out" }
  );
  pop.onfinish = () => number.remove();
  pop.oncancel = () => number.remove();
}

// 담은 물품의 아이콘이 누른 버튼에서 장바구니 버튼으로 포물선을 그리며 날아간다.
// 누른 자리에는 '+1'이 뜬다(담기는 한 번에 한 개씩이다).
// 장식일 뿐이라 장바구니 버튼이 없거나, 동작 줄이기 설정이거나, 그림이 없으면 아무것도 하지 않는다.
export function flyToCart(name: string, from: Element) {
  const target = document.querySelector("[data-cart-target]");
  if (!target || typeof from.animate !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const start = center(from);
  popNumber(start);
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
