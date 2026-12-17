import { css, keyframes } from "@emotion/react";
import { breakpoints } from "@/ui";
import { NAV_BAR_SPACE } from "./AppNav.styles";

const swirl = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const PORTAL =
  "radial-gradient(#fff 12%, var(--ui-palette-sky-200) 42%, var(--ui-palette-sky-400) 72%)";

export const styles = {
  // 오른쪽 아래에 떠 있는 둥근 버튼. 맨 위로 순간 이동하는 포탈 모양이다.
  // 아이폰 하단 안전 영역은 피한다(창·알림보다는 아래).
  // 768px 미만은 아래 메뉴 막대(관리자는 그 옆의 관리자 메뉴 버튼) 위에 뜬다.
  button: css`
    --edge: var(--ui-palette-sky-600);
    position: fixed;
    right: var(--ui-page-gutter);
    bottom: calc(
      env(safe-area-inset-bottom) + ${NAV_BAR_SPACE} +
        var(--ui-ad-anchor-bottom) + var(--ui-space-2)
    );
    z-index: var(--ui-z-nav);
    width: var(--ui-nav-item-size);
    height: var(--ui-nav-item-size);
    font-size: var(--ui-icon-size-lg);
    color: var(--ui-color-primary);
    background: ${PORTAL};
    border-radius: 50%;

    &:hover:not(:disabled) {
      --edge: var(--ui-palette-sky-600);
      background: ${PORTAL};
    }

    /* 포탈 둘레를 도는 빛줄기. 길이가 다른 테두리 호 세 개로 그린다 */
    &::before,
    &::after {
      position: absolute;
      top: -9px;
      right: -9px;
      bottom: -9px;
      left: -9px;
      z-index: -1;
      content: "";
      border: 4px solid transparent;
      border-top-color: var(--ui-palette-sky-400);
      border-left-color: var(--ui-color-bg-container);
      border-radius: 50%;
      animation: ${swirl} 2.2s linear infinite;
    }

    &::after {
      top: -15px;
      right: -15px;
      bottom: -15px;
      left: -15px;
      border-width: 3px;
      border-top-color: var(--ui-palette-sky-200);
      border-right-color: var(--ui-palette-sky-600);
      border-left-color: transparent;
      animation-duration: 3.4s;
      animation-direction: reverse;
    }

    @media (min-width: ${breakpoints.tablet}) {
      right: var(--ui-space-6);
      bottom: calc(var(--ui-space-6) + var(--ui-ad-anchor-bottom));
    }
  `,
};
