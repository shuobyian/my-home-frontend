import { css } from "@emotion/react";
import { breakpoints } from "@/ui";
import { ADMIN_NAV_SPACE, NAV_BAR_SPACE } from "./AppNav.styles";

// 왼쪽 세로 광고를 두는 화면. 넓이는 본문 최대 폭(1280px)에 광고 자리를 더한 정도,
// 높이는 위 메뉴 막대 아래에 160×600 광고가 다 들어갈 만큼이다
export const SIDE_AD_QUERY = "(min-width: 1440px) and (min-height: 760px)";

// 화면 맨 아래 바닥 그림의 높이. 본문 아래 여백과 같아 footer의 제작자 표시가 바닥 바로 위에 온다.
// 768px 미만은 아래에 떠 있는 메뉴 막대와 아이폰 하단 안전 영역을 바닥이 받친다
const GROUND_COMPACT = `calc(env(safe-area-inset-bottom) + ${NAV_BAR_SPACE} + var(--ui-ad-anchor-bottom))`;
const GROUND = "calc(var(--ui-space-9) + var(--ui-ad-anchor-bottom))";

export const styles = {
  // 내용이 짧아도 화면 높이를 채워, 화면(로그인 등)이 남은 높이 안에서 가운데 정렬하고 바닥 그림이 맨 아래에 온다.
  // AdSense가 광고를 감싼 요소마다 min-height: 0 !important를 직접 써 넣으므로, 건드릴 수 없는 가상 요소가
  // 같은 칸에서 높이를 잡고 layout이 그만큼 늘어나게 한다(dvh를 모르는 브라우저는 vh)
  viewport: css`
    display: grid;
    grid-template-columns: minmax(0, 1fr);

    &::before {
      grid-area: 1 / 1;
      width: 0;
      height: 100vh;
      height: 100dvh;
      content: "";
    }
  `,

  // 768px 이상은 메뉴(위 가운데에 떠 있는 막대) 아래에 본문이 온다. 미만은 메뉴가 화면 아래에 떠 있다.
  // 배경 풍경(Scenery)을 본문 뒤에 깔 수 있게 쌓는 영역을 따로 만든다
  layout: css`
    position: relative;
    z-index: 0;
    display: flex;
    flex-direction: column;
    grid-area: 1 / 1;
    background-image: var(--ui-wallpaper);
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
    padding: 0 var(--ui-page-gutter) ${GROUND_COMPACT};

    @media (min-width: ${breakpoints.tablet}) {
      --ui-page-gutter: var(--ui-space-5);
      padding-bottom: ${GROUND};
    }

    @media (min-width: ${breakpoints.wide}) {
      --ui-page-gutter: var(--ui-space-6);
    }
  `,

  // 내용 없이 회전 표시(Spin)만 있는 동안에는 화면 높이를 채운다. 화면이 잠깐 짧아져 스크롤바가 사라졌다 생기거나
  // footer가 올라왔다 내려가지 않게 한다. 내용 위에 겹친 회전 표시(aria-busy 안)는 높이가 그대로라 뺀다
  main: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    outline: none;

    &:has([role="status"]:not([aria-busy="true"] *)) {
      min-height: 100vh;
    }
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

  // 화면 맨 아래의 바닥(장식, components/theme/Ground). 본문 뒤에 깔린다
  ground: css`
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: ${GROUND_COMPACT};
    pointer-events: none;

    @media (min-width: ${breakpoints.tablet}) {
      height: ${GROUND};
    }
  `,

  // 제작자 표시. 본문이 짧아도 맨 아래에 붙는다
  footer: css`
    display: flex;
    justify-content: center;
    margin-top: auto;
    padding: var(--ui-space-7) 0 18px;
  `,

  // 제작자 표시. 테마에 따라 표지판(signpost)이나 벽에 건 액자(plaque)가 된다
  sign: css`
    position: relative;
    display: flex;
    flex-direction: column;
    padding: var(--ui-space-2) var(--ui-space-5);
    font-size: var(--ui-font-size-sm);
    text-align: center;
    word-break: keep-all;
    text-wrap: balance;
  `,

  // 메이플스토리: 지형에 박힌 나무 표지판. 기둥 두 개는 판 아래로 내려와 지형에 닿는다
  signpost: css`
    color: var(--ui-palette-wood-100);
    background: var(--ui-palette-wood-700);
    border: 3px solid var(--ui-palette-wood-900);
    border-radius: var(--ui-radius-sm);
    box-shadow:
      inset 0 3px 0 var(--ui-palette-wood-500),
      var(--ui-shadow-sm);

    &::before,
    &::after {
      position: absolute;
      top: calc(100% + 3px);
      width: 12px;
      height: 20px;
      content: "";
      background: var(--ui-palette-wood-700);
      border: solid var(--ui-palette-wood-900);
      border-width: 0 3px;
    }

    &::before {
      left: 18%;
    }

    &::after {
      right: 18%;
    }
  `,

  // 놀러와 마이홈: 못에 끈으로 걸어 둔 액자
  plaque: css`
    padding: var(--ui-space-2) var(--ui-space-6);
    margin-bottom: var(--ui-space-3);
    background: var(--ui-color-bg-container);
    border: 5px solid var(--ui-color-frame);
    border-radius: var(--ui-radius-sm);
    box-shadow:
      inset 0 0 0 2px var(--ui-color-border-secondary),
      var(--ui-shadow-sm);

    &::before {
      position: absolute;
      bottom: calc(100% - 9px);
      left: calc(50% - 13px);
      z-index: -1;
      width: 26px;
      height: 26px;
      content: "";
      border: solid var(--ui-color-border);
      border-width: 3px 0 0 3px;
      transform: rotate(45deg);
    }

    &::after {
      position: absolute;
      bottom: calc(100% + 17px);
      left: calc(50% - 5px);
      width: 10px;
      height: 10px;
      content: "";
      background: var(--ui-color-frame);
      border-radius: 50%;
    }
  `,

  maker: css`
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
  `,
};
