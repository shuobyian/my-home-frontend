import { css } from "@emotion/react";
import { breakpoints } from "@/ui";

export const styles = {
  // 배경 그림을 깔 수 있게 쌓는 영역을 만든다. 글자색은 물려받는 값이라 이 테마의 색으로 다시 정한다
  screen: css`
    position: relative;
    z-index: 0;
    padding: 228px var(--ui-space-4) var(--ui-space-5);
    overflow: hidden;
    color: var(--ui-color-text);
    pointer-events: none;
    user-select: none;
    background-color: var(--ui-color-bg-layout);
    background-image: var(--ui-wallpaper);
    border-radius: var(--ui-radius-lg);

    @media (min-width: ${breakpoints.tablet}) {
      padding-top: 272px;
    }
  `,

  body: css`
    & > section {
      padding: var(--ui-space-4);
    }
  `,

  buttons: css`
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-2);
  `,
};
