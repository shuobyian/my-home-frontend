import { css } from "@emotion/react";

// 왼쪽 세로 광고(고정 160×600) 크기
export const SIDE_AD_WIDTH = "160px";
const SIDE_AD_HEIGHT = "600px";

// AdSense가 보낼 광고가 없다고 응답하면 <ins>에 data-ad-status="unfilled"를 붙인다.
// 그때는 광고 칸(여백 포함)을 통째로 숨겨 빈 자리를 남기지 않는다
const hideWhenUnfilled = `
  &:has(> ins[data-ad-status="unfilled"]) {
    display: none;
  }
`;

export const styles = {
  // 본문과 footer 사이의 배너. 광고가 가로 폭을 넘지 않게 하고 위로 띄운다
  // 광고 iframe에 어떤 z-index가 붙어도 떠 있는 메뉴(z-index 10)를 넘지 못하도록
  // 광고 칸을 따로 쌓는 영역(z-index 0)으로 묶는다
  banner: css`
    position: relative;
    z-index: 0;
    width: 100%;
    min-width: 0;
    margin-top: var(--ui-space-5);
    overflow: hidden;
    text-align: center;

    ${hideWhenUnfilled}
  `,

  bannerIns: css`
    display: block;
  `,

  // 본문 왼쪽에서 스크롤을 따라오는 세로 광고. 위에 붙는 메뉴 막대 아래에 멈춘다
  side: css`
    position: sticky;
    top: calc(
      var(--ui-ad-anchor-top) + var(--ui-space-4) + var(--ui-nav-height) +
        var(--ui-space-2) + var(--ui-space-5)
    );
    z-index: 0;
    flex: none;
    align-self: flex-start;
    width: ${SIDE_AD_WIDTH};
    margin: var(--ui-space-5) 0 0 var(--ui-space-5);

    ${hideWhenUnfilled}
  `,

  sideIns: css`
    display: inline-block;
    width: ${SIDE_AD_WIDTH};
    height: ${SIDE_AD_HEIGHT};
  `,
};
