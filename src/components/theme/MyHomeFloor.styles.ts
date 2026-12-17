import { css } from "@emotion/react";
import { breakpoints } from "@/ui";

export const styles = {
  floor: css`
    position: relative;
    height: 100%;

    & > svg:first-of-type {
      display: block;
    }
  `,

  // 바닥에 놓인 물건. 768px 미만은 아래 메뉴 막대에 가려 두지 않는다
  prop: css`
    position: absolute;
    display: none;
    overflow: visible;

    @media (min-width: ${breakpoints.tablet}) {
      display: block;
    }
  `,

  basket: css`
    bottom: 24px;
    left: calc(50% - 290px);
    width: 88px;
  `,

  plant: css`
    bottom: 22px;
    left: calc(50% + 215px);
    width: 64px;
  `,
};
