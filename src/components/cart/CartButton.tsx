import { CartDrawer } from "@/components/cart/CartDrawer";
import { CART_TARGET } from "@/components/common/flyToCart";
import { CartScope } from "@/domain/cart";
import { css, keyframes } from "@emotion/react";
import { useState } from "react";
import { useCart } from "@/state/cart";
import { Button, CartIcon } from "@/ui";

const pop = keyframes`
  40% {
    transform: scale(1.6);
  }
`;

const countStyle = css`
  min-width: var(--ui-badge-size);
  padding: 0 var(--ui-space-1-5);
  font-size: var(--ui-font-size);
  font-variant-numeric: tabular-nums;
  line-height: var(--ui-badge-size);
  color: var(--ui-color-text-inverse);
  background: var(--ui-palette-coral-700);
  border-radius: var(--ui-radius-full);
  animation: ${pop} var(--ui-duration-pop) var(--ui-ease);
`;

// 장바구니 버튼. 담긴 수량을 버튼 안에 보여 주고 누르면 장바구니(서랍)를 연다.
// 물품을 담는 화면(홈·시세 조작 모드)에 놓고, 그 화면의 장바구니(scope)만 보여 준다.
export function CartButton({ scope }: { scope: CartScope }) {
  const { totalCount } = useCart(scope);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        {...CART_TARGET}
        icon={<CartIcon />}
        aria-haspopup='dialog'
        // 수량 표시는 숫자만 보이므로 접근 이름에는 "개"를 붙여 알린다
        aria-label={totalCount > 0 ? `장바구니 ${totalCount}개` : undefined}
        onClick={() => setOpen(true)}
      >
        장바구니
        {totalCount > 0 && (
          // 수량이 바뀔 때마다 새로 그려 통 튀게 한다
          <span key={totalCount} aria-hidden='true' css={countStyle}>
            {totalCount > 99 ? "99+" : totalCount}
          </span>
        )}
      </Button>
      <CartDrawer scope={scope} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
