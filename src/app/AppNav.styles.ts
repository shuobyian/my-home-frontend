import { css } from "@emotion/react";
import { breakpoints } from "@/ui";

// 메뉴 높이·안전 여백은 본문과 스크롤 버튼에서도 같은 토큰을 쓴다.
const BAR_HEIGHT = "var(--ui-nav-height)";
export const NAV_BAR_SPACE = "var(--ui-nav-space)";
export const ADMIN_NAV_SPACE = "var(--ui-nav-admin-space)";

// 아래 메뉴 막대를 쓰는 화면(768px 미만). 계정 칸을 헤더로 옮긴다(HeaderAccountNav)
export const COMPACT_NAV_QUERY = `(max-width: ${parseInt(breakpoints.tablet) - 1}px)`;

// 360px 미만의 아주 좁은 화면. 관리자는 관리자 메뉴 버튼 옆에 막대가 서서 칸이 모자라므로 칸과 간격을 줄인다
const NARROW_SCREEN = "359px";

// 화면에서만 숨긴다. 스크린 리더에는 그대로 읽힌다
const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

// 막대 겉모양(메뉴 막대, 관리자 메뉴 버튼). 아래에 두께가 있는 흰 판이다
const surface = css`
  background: var(--ui-color-bg-container);
  border: var(--ui-border-width) solid var(--ui-color-nav-frame);
  box-shadow: var(--ui-shadow-md);
`;

// 둥근 메뉴 막대. 스크롤해도 같은 자리에 있다.
// - 768px 미만: 화면 아래 가운데에 뜬다. 아이콘만 보이고, 칸이 모자라면 칸이 조금씩 줄어 막대 안에 모두 들어간다
//   (옆으로 밀리는 스크롤은 두지 않는다).
//   관리자는 오른쪽 아래에 관리자 메뉴 버튼이 서므로 그 왼쪽 자리의 가운데에 선다.
// - 768px 이상: 화면 위 가운데에 붙는다. 아이콘만 보인다.
// - 1024px 이상: 아이콘과 이름이 함께 보인다. 로그아웃은 늘 아이콘만 보인다.
// 관리자 메뉴(adminNav)는 768px 미만에서는 버튼을 눌러 위로 여는 메뉴, 이상에서는 오른쪽 가운데의 세로 막대다.
// 이름은 화면에서만 숨겨 스크린 리더에는 항상 읽히고, 아이콘만 보일 때는 title로 알려 준다.
export const styles = {
  // 768px 미만은 좌우 10px 안에서 내용 너비만큼 가운데에 선다.
  // fit-content는 내용의 최소 너비보다 줄지 않으므로 max-width로 자리 안에 묶는다(넘치면 칸이 줄어든다)
  nav: css`
    position: fixed;
    right: var(--ui-nav-offset);
    bottom: calc(
      env(safe-area-inset-bottom) + var(--ui-nav-offset) +
        var(--ui-ad-anchor-bottom)
    );
    left: var(--ui-nav-offset);
    z-index: var(--ui-z-nav);
    display: flex;
    width: fit-content;
    max-width: calc(100% - 2 * var(--ui-nav-offset));
    margin: 0 auto;

    @media (max-width: ${NARROW_SCREEN}) {
      --ui-nav-item-size: 40px;
    }

    @media (min-width: ${breakpoints.tablet}) {
      position: sticky;
      top: var(--ui-ad-anchor-top);
      right: auto;
      bottom: auto;
      left: auto;
      justify-content: center;
      width: auto;
      max-width: none;
      margin: 0;
      padding: var(--ui-space-4) var(--ui-page-gutter) var(--ui-space-2);
    }
  `,

  // 768px 미만: 관리자 메뉴 버튼(오른쪽 10px + 너비 54px)과 10px 띄운다
  navBesideAdmin: css`
    right: calc(${BAR_HEIGHT} + 2 * var(--ui-nav-offset));
    max-width: calc(100% - ${BAR_HEIGHT} - 3 * var(--ui-nav-offset));
  `,

  list: css`
    ${surface}
    display: flex;
    gap: var(--ui-space-1);
    align-items: center;
    max-width: 100%;
    margin: 0;
    padding: var(--ui-nav-padding);
    list-style: none;
    border-radius: var(--ui-radius-full);

    @media (max-width: ${NARROW_SCREEN}) {
      gap: 2px;
    }
  `,

  // 768px 미만에서는 칸이 모자라면 칸 너비가 줄어든다(아이콘 칸보다 작아지지는 않는다)
  entry: css`
    display: flex;
    flex: 0 1 auto;
    width: var(--ui-nav-item-size);
    min-width: var(--ui-space-6);

    @media (min-width: ${breakpoints.tablet}) {
      flex: none;
      width: auto;
    }
  `,

  // 링크와 버튼(로그인·로그아웃)이 같은 모양을 쓴다. 아이콘만 보이는 1024px 미만은 40px 원이다.
  // 현재 화면은 aria-current="page"로 표시한다. :hover 규칙은 전역 a:hover보다 앞서도록 클래스 안에 둔다.
  item: css`
    position: relative;
    display: flex;
    gap: var(--ui-space-2);
    align-items: center;
    flex: 1;
    justify-content: center;
    min-width: 0;
    height: var(--ui-nav-item-size);
    padding: 0;
    font: inherit;
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    color: var(--ui-color-text-secondary);
    white-space: nowrap;
    cursor: pointer;
    background: transparent;
    border: 0;
    border-radius: var(--ui-radius-full);
    transition:
      color var(--ui-motion),
      background-color var(--ui-motion);

    &:hover {
      color: var(--ui-color-text);
      background: var(--ui-color-bg-hover);
    }

    /* 아이콘 칸이 통 튀어 오르고, 누르면 움츠러든다 */
    &:hover > span:first-of-type {
      transform: translateY(-3px) rotate(-6deg) scale(1.1);
    }

    &:active > span:first-of-type {
      transform: scale(0.88);
    }

    &:focus-visible {
      outline-offset: -2px;
    }

    &[aria-busy="true"] {
      cursor: progress;
      opacity: var(--ui-opacity-busy);
    }

    &[aria-current="page"] {
      color: var(--ui-color-accent-text);
      background: var(--ui-color-accent-soft);
    }

    @media (min-width: ${breakpoints.tablet}) {
      flex: none;
      min-width: var(--ui-nav-item-size);
    }

    @media (min-width: ${breakpoints.desktop}) {
      padding: 0 var(--ui-space-3) 0 var(--ui-space-2);
    }
  `,

  icon: css`
    position: relative;
    display: inline-flex;
    flex: none;
    font-size: var(--ui-icon-size);
    transition: transform var(--ui-duration-pop) var(--ui-ease-pop);
  `,

  // 메뉴마다 색이 다른 둥근 아이콘 칸(바탕색은 MenuItem.color). icon 뒤에 둔다
  tile: css`
    align-items: center;
    justify-content: center;
    width: var(--ui-space-6);
    height: var(--ui-space-6);
    font-size: var(--ui-font-size-lg);
    color: var(--ui-color-text-inverse);
    border-radius: 11px;
    box-shadow: inset 0 -3px 0 rgba(40, 20, 30, 0.22);
  `,

  // 1024px 이상에서만 보이는 이름. 긴 닉네임은 말줄임한다
  label: css`
    ${visuallyHidden}

    @media (min-width: ${breakpoints.desktop}) {
      position: static;
      width: auto;
      max-width: 10em;
      height: auto;
      margin: 0;
      text-overflow: ellipsis;
      clip: auto;
    }
  `,

  // 아이콘 오른쪽 위에 겹치는 숫자 뱃지(인증 대기 회원 수)
  badge: css`
    position: absolute;
    top: -8px;
    left: calc(100% - 8px);
    min-width: 18px;
    height: 18px;
    padding: 0 var(--ui-space-1);
    font-size: var(--ui-font-size-xs);
    font-weight: var(--ui-font-weight-semibold);
    font-variant-numeric: tabular-nums;
    line-height: 18px;
    color: var(--ui-color-text-inverse);
    text-align: center;
    pointer-events: none;
    background: var(--ui-color-danger);
    border-radius: var(--ui-radius-full);
  `,

  // 늘 화면에서 숨기는 이름(로그아웃, 관리자 메뉴 버튼)
  hiddenLabel: visuallyHidden,

  // 헤더 오른쪽의 계정 메뉴(768px 미만). 막대와 같은 모양으로 오른쪽 끝에 붙는다
  accountList: css`
    width: fit-content;
    margin-left: auto;
  `,

  // 메뉴 묶음 사이의 세로 구분선
  divider: css`
    flex: none;
    width: 1px;
    height: var(--ui-icon-size);
    margin: 0 var(--ui-space-1);
    background: var(--ui-color-border);
  `,

  // 관리자 메뉴의 자리. 스크롤해도 따라온다.
  // - 768px 미만: 오른쪽 아래(주 메뉴 막대 옆)의 버튼이고, 메뉴는 그 위로 열린다. 열린 메뉴는 '맨 위로' 버튼을 덮는다.
  // - 768px 이상: 오른쪽 세로 가운데의 막대. 본문이 가리지 않도록 AppLayout이 ADMIN_NAV_SPACE만큼 오른쪽 여백을 둔다.
  adminNav: css`
    position: fixed;
    right: var(--ui-nav-offset);
    bottom: calc(
      env(safe-area-inset-bottom) + var(--ui-nav-offset) +
        var(--ui-ad-anchor-bottom)
    );
    z-index: var(--ui-z-nav-admin);
    display: flex;
    flex-direction: column-reverse;
    gap: var(--ui-space-2);
    align-items: flex-end;

    @media (min-width: ${breakpoints.tablet}) {
      top: 50%;
      right: var(--ui-nav-offset);
      bottom: auto;
      transform: translateY(-50%);
    }
  `,

  // 관리자 메뉴를 여닫는 둥근 버튼(768px 미만에서만 보인다)
  adminToggle: css`
    ${surface}
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${BAR_HEIGHT};
    height: ${BAR_HEIGHT};
    padding: 0;
    font: inherit;
    color: var(--ui-color-text-secondary);
    cursor: pointer;
    border-radius: 50%;

    &[aria-expanded="true"] {
      color: var(--ui-color-primary);
    }

    @media (min-width: ${breakpoints.tablet}) {
      display: none;
    }
  `,

  // 막대 모양(list)을 세로로 쌓는다. 768px 미만에서는 열었을 때만 보이고, 이름도 함께 보여 왼쪽에 맞춘다
  adminList: css`
    flex-direction: column;
    align-items: stretch;
    overflow: visible;
    border-radius: calc(var(--ui-nav-height) / 2);

    &:not([data-open]) {
      display: none;
    }

    /* 주 메뉴 칸(entry)의 고정 너비를 풀어 이름 길이만큼 넓어진다 */
    & > li {
      width: auto;
    }

    & a {
      flex: 1;
      justify-content: flex-start;
      padding: 0 var(--ui-space-3);
    }

    @media (min-width: ${breakpoints.tablet}) {
      &:not([data-open]) {
        display: flex;
      }
    }
  `,

  // 이름이 숨은(아이콘만 보이는) 메뉴에 마우스를 올리거나 키보드로 오면 이름 말풍선(data-tip)을 띄운다.
  // 자리는 tipAbove·tipMain·tipAdmin이 정한다. 터치 화면은 누르면 바로 이동하므로 hover로는 띄우지 않는다
  tip: css`
    &::after {
      position: absolute;
      z-index: 1;
      padding: var(--ui-space-0-5) var(--ui-space-2);
      font-family: var(--ui-font-family);
      font-size: var(--ui-font-size-sm);
      line-height: var(--ui-line-height-tight);
      color: var(--ui-color-text-inverse);
      white-space: nowrap;
      pointer-events: none;
      content: attr(data-tip);
      background: var(--ui-color-text);
      border-radius: var(--ui-radius-sm);
      box-shadow: var(--ui-shadow-sm);
      opacity: 0;
      transition: opacity var(--ui-duration-fast) var(--ui-ease);
    }

    &:focus-visible::after {
      opacity: 1;
    }

    @media (hover: hover) {
      &:hover::after {
        opacity: 1;
      }
    }
  `,

  // 주 메뉴: 768px 미만은 아래 막대라 위에, 768~1023px은 위 막대라 아래에 띄운다. 1024px 이상은 이름이 보여 띄우지 않는다
  tipMain: css`
    &::after {
      bottom: calc(100% + var(--ui-space-2));
      left: 50%;
      transform: translateX(-50%);
    }

    @media (min-width: ${breakpoints.tablet}) {
      &::after {
        top: calc(100% + var(--ui-space-2));
        bottom: auto;
      }
    }

    @media (min-width: ${breakpoints.desktop}) {
      &::after {
        display: none;
      }
    }
  `,

  // 관리자 메뉴: 768px 이상의 오른쪽 세로 막대에서 왼쪽에 띄운다. 768px 미만은 열린 메뉴에 이름이 보여 띄우지 않는다
  tipAdmin: css`
    &::after {
      display: none;
    }

    @media (min-width: ${breakpoints.tablet}) {
      &::after {
        display: block;
        top: 50%;
        right: calc(100% + var(--ui-space-2));
        transform: translateY(-50%);
      }
    }
  `,

  // 관리자 메뉴 여는 버튼(768px 미만에서만 보인다): 왼쪽에 띄운다
  tipToggle: css`
    &::after {
      top: 50%;
      right: calc(100% + var(--ui-space-2));
      transform: translateY(-50%);
    }

    /* 메뉴가 열려 있으면 이름이 메뉴에 보이므로 띄우지 않는다 */
    &[aria-expanded="true"]::after {
      display: none;
    }
  `,

  // 관리자 메뉴의 이름. 768px 미만(열린 메뉴)에서만 보인다
  adminLabel: css`
    @media (min-width: ${breakpoints.tablet}) {
      ${visuallyHidden}
    }
  `,
};
