import { css } from "@emotion/react";

export const styles = {
  list: css`
    margin: 0;
    padding: 0;
    list-style: none;
  `,

  // 하위 칸은 왼쪽 선으로 깊이를 보여 준다
  children: css`
    margin: 0 0 0 var(--ui-space-3);
    padding: 0 0 0 var(--ui-space-3);
    list-style: none;
    border-left: 1px solid var(--ui-color-border-secondary);
  `,

  summary: css`
    cursor: pointer;
    border-radius: var(--ui-radius-sm);

    &:hover {
      background: var(--ui-color-bg-hover);
    }
  `,

  // 펼칠 수 없는 칸은 summary의 펼침 표시만큼 들여 맞춘다
  leaf: css`
    padding-left: 1.1em;
  `,

  row: css`
    display: inline-flex;
    gap: var(--ui-space-2);
    align-items: center;
    min-height: var(--ui-control-height);
    vertical-align: middle;
  `,

  icon: css`
    flex: none;
    width: var(--ui-badge-size);
    height: var(--ui-badge-size);
    object-fit: contain;
  `,
};
