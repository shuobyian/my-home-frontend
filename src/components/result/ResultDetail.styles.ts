import { css } from "@emotion/react";

export const styles = {
  // 이름표·값 두 칸 목록. 이름표 폭은 가장 긴 이름표에 맞춘다
  info: css`
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: var(--ui-space-2) var(--ui-space-4);
    margin: 0;

    & > dt {
      color: var(--ui-color-text-secondary);
    }

    & > dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }
  `,

  // 필요 금액 내역(재료비 + 제작비)
  breakdown: css`
    font-size: var(--ui-font-size-sm);
    color: var(--ui-color-text-secondary);
  `,

  // 필요 재료 묶음. 위의 정보 목록과 선으로 나눈다
  section: css`
    display: flex;
    flex-direction: column;
    gap: var(--ui-space-2);
    padding-top: var(--ui-space-4);
    border-top: 1px solid var(--ui-color-border);
  `,

  // 필요 재료 태그
  materials: css`
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-1);
  `,

  material: css`
    display: inline-flex;
    gap: var(--ui-space-1);
    align-items: center;
    padding: 0 var(--ui-space-2);
    font-size: var(--ui-font-size-sm);
    line-height: calc(var(--ui-badge-size) + var(--ui-space-1));
    color: var(--ui-color-primary);
    background: var(--ui-color-primary-bg);
    border-radius: var(--ui-radius-sm);
  `,

  // 태그 왼쪽 그림. 그림 비율은 그대로 두고 칸 안에 맞춘다
  tagIcon: css`
    flex: none;
    width: var(--ui-badge-size);
    height: var(--ui-badge-size);
    margin-left: calc(var(--ui-space-1) * -1);
    object-fit: contain;
  `,

  // 그림이 없을 때의 기본 그림. 기초 재료 표(MaterialImage)의 기본 그림과 같은 모양이다
  tagIconFallback: css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--ui-font-size-sm);
    color: var(--ui-color-primary);
    background: var(--ui-color-primary-bg);
    border-radius: var(--ui-radius-sm);
  `,

  // 하위재료가 있는 필요 재료(물품)는 눌러서 그 물품 상세로 넘어간다
  materialLink: css`
    /* font 단축 속성은 위 태그의 글자 크기·줄 높이까지 덮어써서 글꼴만 물려받는다 */
    font-family: inherit;
    font-weight: inherit;
    cursor: pointer;
    border: 0;

    &:hover {
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid var(--ui-color-primary);
      outline-offset: 1px;
    }
  `,
};
