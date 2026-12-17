import { css } from "@emotion/react";

// 게임 버튼처럼 아래에 두께(--edge 색, --ui-lip 높이)가 있고, 누르면 두께만큼 내려앉는다.
// 두께는 그림자로 그려 버튼 크기와 배치에는 영향을 주지 않는다. 종류별 스타일은 --edge만 바꾼다
export const styles = {
  // aria-busy·disabled 상태는 종류별 스타일(한 단계 낮은 특이도)보다 먼저 와도 이긴다
  button: css`
    --edge: var(--ui-color-border);
    display: inline-flex;
    flex: none;
    gap: var(--ui-space-2);
    align-items: center;
    justify-content: center;
    height: var(--ui-control-height);
    padding: 0 var(--ui-button-padding-x);
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    font-weight: var(--ui-font-weight-medium);
    line-height: 1;
    color: var(--ui-color-text);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    background: var(--ui-color-bg-container);
    border: var(--ui-border-width) solid var(--edge);
    border-radius: var(--ui-radius);
    box-shadow:
      inset 0 2px 0 rgba(255, 255, 255, 0.4),
      0 var(--ui-lip) 0 var(--edge);
    transition:
      color var(--ui-motion),
      background-color var(--ui-motion),
      border-color var(--ui-motion),
      box-shadow var(--ui-duration-fast) var(--ui-ease),
      transform var(--ui-duration-fast) var(--ui-ease);

    & > svg {
      flex: none;
      transition: transform var(--ui-duration-pop) var(--ui-ease-pop);
    }

    &:hover:not(:disabled) > svg {
      transform: rotate(-10deg) scale(1.2);
    }

    &:active:not(:disabled):not([aria-busy="true"]) {
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.4),
        0 1px 0 var(--edge);
      transform: translateY(calc(var(--ui-lip) - 1px));
    }

    &[aria-busy="true"] {
      cursor: progress;
      opacity: var(--ui-opacity-busy);
    }

    &:disabled {
      color: var(--ui-color-text-disabled);
      cursor: not-allowed;
      background: var(--ui-color-bg-disabled);
      border-color: var(--ui-color-border);
      box-shadow: none;
    }
  `,

  default: css`
    &:hover:not(:disabled) {
      --edge: var(--ui-palette-plum-500);
      color: var(--ui-color-primary);
      background: var(--ui-color-bg-hover);
    }

    &:active:not(:disabled) {
      color: var(--ui-color-primary-active);
    }
  `,

  primary: css`
    --edge: var(--ui-color-primary-edge);
    color: var(--ui-color-text-inverse);
    background: var(--ui-color-primary);

    &:hover:not(:disabled) {
      background: var(--ui-color-primary-hover);
    }

    &:active:not(:disabled) {
      background: var(--ui-color-primary-active);
    }
  `,

  // 담기처럼 화면에서 가장 자주 누르는 동작
  accent: css`
    --edge: var(--ui-color-accent-edge);
    color: var(--ui-color-accent-text);
    background: var(--ui-color-accent);

    &:hover:not(:disabled) {
      background: var(--ui-color-accent-hover);
    }
  `,

  danger: css`
    --edge: var(--ui-color-danger);
    color: var(--ui-color-danger);

    &:hover:not(:disabled) {
      --edge: var(--ui-color-danger-hover);
      color: var(--ui-color-danger-hover);
      background: var(--ui-color-error-bg);
    }
  `,

  // primary와 danger를 함께 쓸 때. danger 뒤에 둔다
  primaryDanger: css`
    --edge: var(--ui-color-danger-edge);
    color: var(--ui-color-text-inverse);
    background: var(--ui-color-danger);

    &:hover:not(:disabled) {
      --edge: var(--ui-color-danger-edge);
      color: var(--ui-color-text-inverse);
      background: var(--ui-color-danger-hover);
    }
  `,

  iconOnly: css`
    width: var(--ui-control-height);
    padding: 0;
  `,
};
