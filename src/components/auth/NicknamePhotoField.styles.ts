import { css } from "@emotion/react";

export const styles = {
  // 브라우저 기본 파일 입력. 고르기 버튼만 DS 버튼처럼 보이게 한다
  input: css`
    max-width: 100%;
    color: var(--ui-color-text-secondary);

    &::file-selector-button {
      height: var(--ui-control-height);
      padding: 0 var(--ui-button-padding-x);
      margin-right: var(--ui-space-3);
      font: inherit;
      font-weight: var(--ui-font-weight-medium);
      color: var(--ui-color-text);
      cursor: pointer;
      background: var(--ui-color-bg-container);
      border: var(--ui-border-width) solid var(--ui-color-border);
      border-radius: var(--ui-radius);
    }
  `,

  preview: css`
    display: block;
    max-width: 100%;
    max-height: 240px;
    margin-top: var(--ui-space-3);
    border: var(--ui-border-width) solid var(--ui-color-border-secondary);
    border-radius: var(--ui-radius);
  `,
};
