import { css, keyframes } from "@emotion/react";

const pop = keyframes`
  from {
    transform: scale(0.4);
  }
  to {
    transform: scale(1);
  }
`;

// 버튼과 같은 게임 느낌으로, 상자 아래에 얇은 두께(--edge)를 둔다. 켜지면 주 색으로 채워진다.
// 진짜 체크박스(input)는 보이지 않게 두고 바로 뒤 상자(box)에 상태·포커스를 그린다
export const styles = {
  label: css`
    position: relative;
    display: inline-flex;
    gap: var(--ui-space-2);
    align-items: center;
    vertical-align: middle;
    color: var(--ui-color-text);
    cursor: pointer;
    user-select: none;
  `,

  disabled: css`
    color: var(--ui-color-text-disabled);
    cursor: not-allowed;
  `,

  // 화면에서는 숨기지만 키보드·화면 읽기 프로그램에는 그대로 체크박스다
  input: css`
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
    pointer-events: none;
  `,

  box: css`
    --edge: var(--ui-color-border);
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--ui-space-5);
    height: var(--ui-space-5);
    font-size: var(--ui-font-size-sm);
    color: var(--ui-color-text-inverse);
    background: var(--ui-color-bg-container);
    border: var(--ui-border-width) solid var(--edge);
    border-radius: var(--ui-radius-sm);
    box-shadow: 0 var(--ui-space-0-5) 0 var(--edge);
    transition:
      background-color var(--ui-motion),
      border-color var(--ui-motion),
      box-shadow var(--ui-motion);

    & > svg {
      stroke-width: 3;
      animation: none;
    }

    input:not(:disabled):hover + &,
    label:hover > input:not(:disabled) + & {
      --edge: var(--ui-color-primary-line);
    }

    input:focus + & {
      outline: var(--ui-focus-width) solid var(--ui-color-primary);
      outline-offset: var(--ui-border-width);
    }

    input:focus:not(:focus-visible) + & {
      outline: none;
    }
  `,

  // 켜짐·일부 선택. 표시가 톡 튀어나오며 나타난다
  on: css`
    &&& {
      --edge: var(--ui-color-primary-edge);
      background: var(--ui-color-primary);
    }

    & > svg {
      animation: ${pop} var(--ui-duration-pop) var(--ui-ease-pop);
    }

    @media (prefers-reduced-motion: reduce) {
      & > svg {
        animation: none;
      }
    }
  `,

  boxDisabled: css`
    &&&& {
      --edge: var(--ui-color-border);
      color: var(--ui-color-text-disabled);
      background: var(--ui-color-bg-disabled);
      box-shadow: none;
    }
  `,
};
