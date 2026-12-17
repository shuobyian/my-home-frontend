import { css } from "@emotion/react";

export const styles = {
  grid: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
    gap: var(--ui-space-5);
    padding: 0;
    margin: 0;
    list-style: none;
  `,

  retry: css`
    align-self: flex-start;
  `,
};
