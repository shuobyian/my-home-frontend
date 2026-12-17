import { css } from "@emotion/react";

// 가지 선 길이(부모 칸 → 세로 줄기 → 자식 칸)
const STUB = "var(--ui-space-4)";
const LINE = "1px solid var(--ui-color-border)";

export const styles = {
  // 드래그로 옮기는 맵 창. 안의 내용은 transform으로 움직인다
  viewport: css`
    position: relative;
    height: max(400px, calc(100dvh - 280px));
    overflow: hidden;
    cursor: grab;
    touch-action: none;
    user-select: none;
    // 왼쪽 위의 연한 보라에서 흰색으로 부드럽게 넘어간다
    background: linear-gradient(
      150deg,
      var(--ui-color-primary-bg),
      var(--ui-color-bg-container) 70%
    );
    border: 1px solid var(--ui-color-border-secondary);
    border-radius: var(--ui-radius-xl);
    box-shadow: var(--ui-shadow-sm);

    &:active {
      cursor: grabbing;
    }
  `,

  content: css`
    position: absolute;
    top: 0;
    left: 0;
    transform-origin: 0 0;
  `,

  controls: css`
    position: absolute;
    top: var(--ui-space-2);
    right: var(--ui-space-2);
    z-index: 1;
    display: flex;
    gap: var(--ui-space-1);
  `,

  // 맨 위 물품(맵 첫 줄)은 세로로 늘어놓는다
  roots: css`
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-2);
    align-items: flex-start;
  `,

  // 칸과 그 자식들(오른쪽)
  branch: css`
    display: flex;
    align-items: center;
  `,

  // 부모 칸에서 세로 줄기까지 가로선
  children: css`
    position: relative;
    display: flex;
    flex-direction: column;
    padding-left: ${STUB};

    &::before {
      position: absolute;
      top: 50%;
      left: 0;
      width: ${STUB};
      content: "";
      border-top: ${LINE};
    }
  `,

  // 세로 줄기(첫 자식은 가운데부터, 마지막 자식은 가운데까지)와 자식 칸으로 가는 가로선
  child: css`
    position: relative;
    padding: var(--ui-space-1) 0 var(--ui-space-1) ${STUB};

    &::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      content: "";
      border-left: ${LINE};
    }

    &:first-of-type::before {
      top: 50%;
    }

    &:last-of-type::before {
      bottom: 50%;
    }

    &::after {
      position: absolute;
      top: 50%;
      left: 0;
      width: ${STUB};
      content: "";
      border-top: ${LINE};
    }
  `,

  node: css`
    display: inline-flex;
    flex: none;
    gap: var(--ui-space-2);
    align-items: center;
    padding: var(--ui-space-1) var(--ui-space-3);
    font: inherit;
    color: var(--ui-color-text);
    white-space: nowrap;
    background: var(--ui-color-bg-container);
    border: 1px solid var(--ui-color-border);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-sm);
  `,

  product: css`
    &:hover {
      border-color: var(--ui-color-primary-border);
    }
  `,

  // 물품 칸의 이름 부분(누르면 펼친다)
  toggle: css`
    display: inline-flex;
    gap: var(--ui-space-2);
    align-items: center;
    padding: 0;
    font: inherit;
    color: inherit;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--ui-radius-sm);

    &:focus-visible {
      outline: none;
      box-shadow: var(--ui-focus-ring);
    }
  `,

  // 그림 버튼(누르면 크게 본다)
  thumb: css`
    display: inline-flex;
    flex: none;
    padding: 0;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--ui-radius-sm);

    &:focus-visible {
      outline: none;
      box-shadow: var(--ui-focus-ring);
    }
  `,

  productOpen: css`
    background: var(--ui-color-primary-bg);
    border-color: var(--ui-color-primary-border);
  `,

  basic: css`
    background: var(--ui-color-fill-alter);
    box-shadow: none;
  `,

  problem: css`
    background: var(--ui-color-error-bg);
    border-color: var(--ui-color-error-border);
    box-shadow: none;
  `,

  chevron: css`
    display: inline-flex;
    color: var(--ui-color-text-secondary);
    transition: transform var(--ui-duration-fast) var(--ui-ease);
  `,

  chevronOpen: css`
    transform: rotate(90deg);
  `,

  icon: css`
    flex: none;
    width: var(--ui-badge-size);
    height: var(--ui-badge-size);
    object-fit: contain;
  `,

  // 물품 사진·기초 재료 표 팝오버. 위치는 RecipeTree가 정한다. 긴 표를 스크롤하도록 마우스를 올릴 수 있다
  popover: css`
    position: fixed;
    top: 0;
    left: 0;
    max-width: calc(100vw - 16px);
    max-height: calc(100vh - 16px);
    overflow: auto;
    z-index: var(--ui-z-overlay);
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-2);
    padding: var(--ui-space-3);
    background: var(--ui-color-bg-container);
    border: 1px solid var(--ui-color-border-secondary);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-lg);
  `,

  // 사진 옆에 표를 두고, 자리가 모자라면 표를 아래로 내린다
  popoverBody: css`
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-3);
    align-items: flex-start;
  `,

  popoverPhoto: css`
    flex: none;
    width: 240px;
  `,

  // 그림이 없을 때의 기본 그림. icon 뒤에 둔다(필요 재료 태그의 기본 그림과 같은 모양)
  fallback: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--ui-font-size-sm);
    color: var(--ui-color-primary);
    background: var(--ui-color-primary-bg);
    border-radius: var(--ui-radius-sm);
  `,
};
