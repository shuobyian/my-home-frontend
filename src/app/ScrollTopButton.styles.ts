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

const rise = keyframes`
  50% {
    transform: translateY(-5px);
  }
`;

const ENVELOPE =
  "radial-gradient(ellipse 22% 60% at 50% 44%, #fff 97%, transparent), radial-gradient(ellipse 46% 64% at 50% 44%, var(--ui-color-accent) 97%, transparent), linear-gradient(#fff, #fff)";

export const styles = {
  // 오른쪽 아래에 떠 있는 둥근 버튼. 아이폰 하단 안전 영역은 피한다(창·알림보다는 아래).
  // 768px 미만은 아래 메뉴 막대(관리자는 그 옆의 관리자 메뉴 버튼) 위에 뜬다.
  button: css`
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
    border-radius: 50%;

    @media (min-width: ${breakpoints.tablet}) {
      right: var(--ui-space-6);
      bottom: calc(var(--ui-space-6) + var(--ui-ad-anchor-bottom));
    }
  `,

  // 메이플스토리: 맨 위로 순간 이동하는 포탈. 둘레를 빛줄기가 돈다(길이가 다른 테두리 호)
  portal: css`
    --edge: var(--ui-palette-sky-600);
    color: var(--ui-color-primary);
    background: ${PORTAL};

    &:hover:not(:disabled) {
      --edge: var(--ui-palette-sky-600);
      background: ${PORTAL};
    }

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
  `,

  // 놀러와 마이홈: 위로 떠오르는 열기구. 버튼이 풍선이고 아래에 줄(::before)과 바구니(::after)가 달린다
  balloon: css`
    --edge: var(--ui-color-accent-edge);
    margin-bottom: var(--ui-space-5);
    color: var(--ui-color-accent-text);
    background: ${ENVELOPE};
    border-radius: 50% 50% 48% 48% / 46% 46% 54% 54%;
    box-shadow: var(--ui-shadow-md);
    animation: ${rise} 3.2s ease-in-out infinite;

    &:hover:not(:disabled) {
      --edge: var(--ui-color-accent-edge);
      color: var(--ui-color-accent-text);
      background: ${ENVELOPE};
    }

    &::before {
      position: absolute;
      top: 100%;
      left: calc(50% - 8px);
      width: 16px;
      height: 10px;
      content: "";
      border: solid var(--ui-color-frame);
      border-width: 0 2px;
    }

    &::after {
      position: absolute;
      top: calc(100% + 8px);
      left: calc(50% - 10px);
      width: 20px;
      height: 13px;
      content: "";
      background: var(--ui-palette-wood-500);
      border: 2px solid var(--ui-color-frame);
      border-radius: 3px 3px 7px 7px;
    }
  `,
};
