import { css } from "@emotion/react";

export const styles = {
  card: css`
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: var(--ui-space-2);
    background: var(--ui-color-bg-container);
    border: var(--ui-border-width) solid var(--ui-color-border-secondary);
    border-radius: var(--ui-radius-xl);
    box-shadow: var(--ui-shadow-sm);
  `,

  active: css`
    border-color: var(--ui-color-primary);
    box-shadow:
      0 0 0 2px var(--ui-color-primary),
      var(--ui-shadow-md);
  `,

  footer: css`
    display: flex;
    gap: var(--ui-space-4);
    align-items: center;
    justify-content: space-between;
    padding: var(--ui-space-4) var(--ui-space-3) var(--ui-space-3);
  `,

  text: css`
    min-width: 0;
    word-break: keep-all;
  `,

  name: css`
    margin: 0 0 var(--ui-space-1);
    font-size: var(--ui-font-size-xl);
  `,

  description: css`
    margin: 0;
    color: var(--ui-color-text-secondary);
  `,

  badge: css`
    display: inline-flex;
    flex: none;
    gap: var(--ui-space-1);
    align-items: center;
    height: var(--ui-control-height);
    padding: 0 var(--ui-space-3);
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    color: var(--ui-color-primary);
    background: var(--ui-color-primary-bg);
    border-radius: var(--ui-radius-full);
  `,
};
