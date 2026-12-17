import { breakpoints } from "@/ui";
import { css, keyframes } from "@emotion/react";

const compact = `@media (max-width: ${parseInt(breakpoints.tablet) - 1}px)`;

const popIn = keyframes`
  from {
    transform: scale(0.7) rotate(-6deg);
  }
`;

// 하늘 위에서도 읽히도록 글자 둘레에 테를 두르고 아래에 두께를 준다(게임 제목 글자)
const OUTLINE = [
  "3px 0",
  "-3px 0",
  "0 3px",
  "0 -3px",
  "2px 2px",
  "-2px 2px",
  "2px -2px",
  "-2px -2px",
]
  .map((offset) => `${offset} 0 var(--ui-color-logo-line)`)
  .concat("0 6px 0 rgba(40, 20, 30, 0.22)")
  .join(", ");

export const styles = {
  header: css`
    display: flex;
    flex-wrap: wrap;
    gap: var(--ui-space-3);
    align-items: center;
    padding: var(--ui-space-5) 0 var(--ui-header-gap-compact);

    /* 계정 메뉴(768px 미만)는 오른쪽 끝에 선다 */
    & > nav {
      margin-left: auto;
    }

    @media (min-width: ${breakpoints.tablet}) {
      gap: var(--ui-space-5);
      padding: var(--ui-space-5) 0 var(--ui-header-gap);
    }
  `,
  homeLink: css`
    display: inline-flex;
    gap: var(--ui-space-3);
    align-items: center;
    color: var(--ui-color-logo);
    border-radius: var(--ui-radius);

    &:hover {
      color: var(--ui-color-logo);
    }

    &:hover img {
      transform: rotate(-6deg) scale(1.08);
    }
  `,
  // 사이트 얼굴인 캐릭터 그림. 흰 테를 두른 스티커처럼 보인다
  mark: css`
    flex: none;
    width: 60px;
    height: 60px;
    border: 4px solid var(--ui-color-bg-container);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-md);
    transition: transform var(--ui-duration-pop) var(--ui-ease-pop);

    @media (min-width: ${breakpoints.tablet}) {
      width: 80px;
      height: 80px;
      border-radius: var(--ui-radius-xl);
    }
  `,
  game: css`
    display: block;
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    line-height: var(--ui-line-height-tight);
    color: var(--ui-color-logo-game);
    text-shadow: ${OUTLINE};
  `,
  title: css`
    margin: 0;
    font-size: var(--ui-font-size-3xl);
    line-height: var(--ui-line-height-tight);
    color: inherit;
    white-space: nowrap;
    text-shadow: ${OUTLINE};

    @media (min-width: ${breakpoints.tablet}) {
      font-size: 44px;
    }
  `,
  // 캐릭터가 말하는 말풍선. 꼬리는 왼쪽(768px 미만은 위쪽)의 캐릭터를 가리킨다
  description: css`
    position: relative;
    margin: 0;
    padding: var(--ui-space-2) var(--ui-space-4);
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    color: var(--ui-color-text);
    background: var(--ui-color-bg-container);
    border-radius: var(--ui-radius-lg);
    box-shadow: var(--ui-shadow-sm);
    transform-origin: 0 50%;
    animation: ${popIn} var(--ui-duration-pop) var(--ui-ease-pop);

    &::before {
      position: absolute;
      top: calc(50% - 8px);
      left: -11px;
      content: "";
      border: solid transparent;
      border-width: 8px 12px 8px 0;
      border-right-color: var(--ui-color-bg-container);
    }

    ${compact} {
      max-width: 62%;
      padding: var(--ui-space-2) var(--ui-space-3);
      font-size: var(--ui-font-size);
      line-height: var(--ui-line-height-heading);
      word-break: keep-all;
      text-wrap: balance;
      transform-origin: 30px 0;

      &::before {
        top: -10px;
        left: 22px;
        border-width: 0 8px 11px;
        border-right-color: transparent;
        border-bottom-color: var(--ui-color-bg-container);
      }
    }
  `,
  // 말풍선을 늘 다음 줄로 내린다(768px 미만은 오른쪽에 계정 메뉴가 선다)
  lineBreak: css`
    display: none;

    ${compact} {
      display: block;
      flex-basis: 100%;
      height: 0;
      margin-top: calc(var(--ui-space-3) * -1);
    }
  `,
};
