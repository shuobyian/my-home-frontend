import { css } from "@emotion/react";

export const styles = {
  // 본문과 footer 사이에 둔다. 광고가 가로 폭을 넘지 않게 하고 위아래로 띄운다
  container: css`
    width: 100%;
    min-width: 0;
    margin-top: var(--ui-space-5);
    overflow: hidden;
    text-align: center;
  `,

  ins: css`
    display: block;
  `,
};
