import { css } from "@emotion/react";
import { breakpoints } from "@/ui";
import { ADMIN_NAV_SPACE, NAV_BAR_SPACE } from "./AppNav.styles";

// 왼쪽 세로 광고를 두는 화면. 넓이는 본문 최대 폭(1280px)에 광고 자리를 더한 정도,
// 높이는 위 메뉴 막대 아래에 160×600 광고가 다 들어갈 만큼이다
export const SIDE_AD_QUERY = "(min-width: 1440px) and (min-height: 760px)";

export const styles = {
  // 768px 이상은 메뉴(위 가운데에 떠 있는 막대) 아래에 본문이 온다. 미만은 메뉴가 화면 아래에 떠 있다.
  // 화면 높이를 채워 화면(로그인 등)이 남은 높이 안에서 가운데 정렬할 수 있게 한다(dvh를 모르는 브라우저는 vh)
  // 배경 풍경(Scenery)을 본문 뒤에 깔 수 있게 쌓는 영역을 따로 만든다
  layout: css`
    position: relative;
    z-index: 0;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
  `,

  // 왼쪽 세로 광고와 본문을 나란히 두는 줄. 화면 높이의 남은 부분을 채워 footer가 맨 아래에 붙는다
  body: css`
    display: flex;
    flex: 1;
    justify-content: center;
    min-width: 0;
  `,

  // 본문 영역. 768px 미만은 아래 메뉴 막대와 아이폰 하단 안전 영역에 가리지 않도록 아래 여백을 둔다.
  // 768px 이상은 좌우 여백을 넓히고, 1280px 이상은 더 넓힌다.
  content: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    width: 100%;
    max-width: var(--ui-content-max-width);
    margin: 0 auto;
    padding: 0 var(--ui-page-gutter)
      calc(
        env(safe-area-inset-bottom) + ${NAV_BAR_SPACE} +
          var(--ui-ad-anchor-bottom)
      );

    @media (min-width: ${breakpoints.tablet}) {
      --ui-page-gutter: var(--ui-space-5);
      padding-bottom: calc(var(--ui-space-5) + var(--ui-ad-anchor-bottom));
    }

    @media (min-width: ${breakpoints.wide}) {
      --ui-page-gutter: var(--ui-space-6);
    }
  `,

  main: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    outline: none;
  `,

  skipLink: css`
    position: fixed;
    top: var(--ui-space-3);
    left: var(--ui-space-3);
    z-index: var(--ui-z-overlay);
    padding: var(--ui-space-2) var(--ui-space-4);
    color: var(--ui-color-text-inverse);
    background: var(--ui-color-primary);
    border-radius: var(--ui-radius);
    transform: translateY(calc(-100% - var(--ui-space-5)));

    &:focus {
      transform: translateY(0);
    }
  `,

  // 왼쪽 세로 광고가 있으면 가운데 정렬은 body가 맡고, 본문은 광고 옆의 남은 폭을 쓴다
  besideAd: css`
    margin: 0;
  `,

  // 768px 이상에서 관리자는 오른쪽에 떠 있는 관리자 메뉴 막대에 본문(입력칸·버튼)이 가리지 않게 한다.
  // 768px 미만은 관리자 메뉴가 오른쪽 아래 버튼으로 접혀 비워 두지 않는다.
  // content의 1280px 규칙보다 뒤에 놓여야 덮이지 않는다(AppLayout이 content 다음에 준다).
  adminSpace: css`
    @media (min-width: ${breakpoints.tablet}) {
      padding-right: ${ADMIN_NAV_SPACE};
    }
  `,

  // 제작자 표시. 본문이 짧아도 맨 아래에 붙는다
  footer: css`
    margin-top: auto;
    padding: var(--ui-space-6) 0 var(--ui-space-3);
    font-size: var(--ui-font-size-sm);
    text-align: center;
  `,
};
