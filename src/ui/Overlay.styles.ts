import { css, keyframes } from "@emotion/react";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;

// 아래에서 살짝 떠오르며 커진다
const zoomIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.86);
  }
`;

const slideIn = keyframes`
  from {
    transform: translateX(100%);
  }
`;

const slideUp = keyframes`
  from {
    transform: translateY(100%);
  }
`;

// 창 이름표. 흰 틀 안쪽에 둥근 보라 판을 끼운 게임 창 모양이다(Modal·Drawer·BottomSheet 공통)
const titlePlate = css`
  display: flex;
  gap: var(--ui-space-3);
  align-items: center;
  justify-content: space-between;
  padding: var(--ui-space-2) var(--ui-space-2) var(--ui-space-2)
    var(--ui-space-4);
  color: var(--ui-color-text-inverse);
  background: var(--ui-color-primary);
  border-radius: var(--ui-radius-lg);
  box-shadow: inset 0 -3px 0 var(--ui-color-primary-active);
`;

export const styles = {
  mask: css`
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: var(--ui-z-overlay);
    background: var(--ui-color-mask);
    animation: ${fadeIn} var(--ui-motion);
  `,

  // 열릴 때 포커스를 받는 틀일 뿐이라 외곽선을 그리지 않는다
  panel: css`
    background: var(--ui-color-bg-container);
    box-shadow: var(--ui-shadow-lg);

    &:focus {
      outline: none;
    }
  `,

  title: css`
    flex: 1;
    min-width: 0;
    margin: 0;
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-xl);
    font-weight: var(--ui-font-weight-semibold);
    line-height: var(--ui-line-height-heading);
    overflow-wrap: break-word;
  `,

  close: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--ui-control-height);
    height: var(--ui-control-height);
    padding: 0;
    font-size: var(--ui-icon-size);
    color: var(--ui-color-text-inverse);
    cursor: pointer;
    background: var(--ui-palette-coral-500);
    border: 3px solid var(--ui-color-bg-container);
    border-radius: var(--ui-radius-full);
    transition: transform var(--ui-duration-pop) var(--ui-ease-pop);

    &:hover:not(:disabled) {
      transform: rotate(90deg) scale(1.08);
    }

    /* 보라 이름표 위에서도 보이도록 외곽선을 노랑으로 그린다 */
    &:focus-visible {
      outline-color: var(--ui-color-accent);
    }

    &:disabled {
      cursor: not-allowed;
      background: var(--ui-color-text-disabled);
    }
  `,

  // Modal: 위쪽 여유를 두고 가운데에 놓는다. 내용이 길면 마스크가 스크롤한다
  modalMask: css`
    padding: var(--ui-space-9) 0 var(--ui-space-5);
    overflow: auto;

    @media (max-width: 767px) {
      padding-top: var(--ui-space-4);
    }
  `,

  modal: css`
    max-width: calc(100vw - var(--ui-space-6));
    margin: 0 auto;
    padding: var(--ui-space-5);
    border-radius: var(--ui-radius-xl);
    animation: ${zoomIn} var(--ui-duration-pop) var(--ui-ease-pop);
  `,

  // 창의 안쪽 여백(space-5)을 되돌려 이름표가 틀에 가깝게 놓이게 한다
  modalHeader: css`
    ${titlePlate}
    margin: calc(var(--ui-space-3) * -1) calc(var(--ui-space-3) * -1)
      var(--ui-space-5);
  `,

  modalFooter: css`
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-2);
    justify-content: flex-end;
    margin-top: var(--ui-space-5);
  `,

  // Drawer: 오른쪽 전체 높이
  drawer: css`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    max-width: 100vw;
    border-radius: var(--ui-radius-xl) 0 0 var(--ui-radius-xl);
    animation: ${slideIn} var(--ui-motion);
  `,

  drawerHeader: css`
    ${titlePlate}
    flex: none;
    margin: var(--ui-space-3);
  `,

  drawerBody: css`
    flex: 1;
    min-height: 0;
    padding: var(--ui-space-2) var(--ui-space-5);
    overflow: auto;
  `,

  // 서랍 아래에 고정된 영역. 본문 스크롤과 선으로 나눈다
  drawerFooter: css`
    display: flex;
    flex: none;
    flex-direction: column;
    padding: var(--ui-space-4) var(--ui-space-5);
    border-top: var(--ui-border-width) solid var(--ui-color-border-secondary);
  `,

  // 화면 아래에 붙어 올라오는 시트. 내용이 길면 화면 높이의 85%에서 멈추고 안에서 스크롤한다
  sheet: css`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    max-height: 85vh;
    border-radius: var(--ui-radius-xl) var(--ui-radius-xl) 0 0;
    animation: ${slideUp} var(--ui-motion);
  `,

  // 시트임을 알리는 위쪽 손잡이 모양(장식)
  sheetHandle: css`
    flex: none;
    width: 48px;
    height: 6px;
    margin: var(--ui-space-2) auto 0;
    background: var(--ui-color-primary-border);
    border-radius: var(--ui-radius-full);
  `,

  sheetHeader: css`
    ${titlePlate}
    flex: none;
    margin: var(--ui-space-2) var(--ui-space-3) 0;
  `,

  sheetBody: css`
    flex: 1;
    min-height: 0;
    padding: var(--ui-space-4) var(--ui-space-5)
      calc(var(--ui-space-5) + env(safe-area-inset-bottom));
    overflow: auto;
  `,
};
