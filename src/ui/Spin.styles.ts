import { css, keyframes } from "@emotion/react";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const hop = keyframes`
  0%, 100% {
    transform: translateY(0) scale(1.08, 0.9);
    animation-timing-function: cubic-bezier(0.2, 0.7, 0.4, 1);
  }
  50% {
    transform: translateY(-16px);
    animation-timing-function: cubic-bezier(0.6, 0, 0.8, 0.3);
  }
`;

const flip = keyframes`
  to {
    transform: rotateY(360deg);
  }
`;

const simmer = keyframes`
  0%, 100% {
    transform: rotate(-4deg);
  }
  50% {
    transform: translateY(-2px) rotate(4deg);
  }
`;

export const styles = {
  spinner: css`
    display: inline-block;
    flex: none;
    width: 1em;
    height: 1em;
    vertical-align: -0.125em;
    border: var(--ui-focus-width) solid currentColor;
    border-right-color: transparent;
    border-radius: var(--ui-radius-full);
    animation: ${spin} 0.75s linear infinite;
  `,

  // 불러오는 동안 튀는 금화. 튀는 움직임(바깥)과 도는 움직임(안쪽)을 나눈다
  coin: css`
    display: inline-flex;
    flex: none;
    margin-top: var(--ui-space-4);
    font-size: var(--ui-space-7);
    transform-origin: bottom;
    animation: ${hop} 0.7s infinite;
  `,

  coinFace: css`
    display: inline-flex;
    animation: ${flip} 1.4s linear infinite;
  `,

  // 머리 위에 뜨는 제작 말풍선. 꼬리가 아래를 가리킨다
  bubble: css`
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 72px;
    margin-bottom: 10px;
    background: var(--ui-color-bg-container);
    border-radius: 50%;
    box-shadow: var(--ui-shadow-md);

    &::after {
      position: absolute;
      top: calc(100% - 4px);
      left: calc(50% - 9px);
      content: "";
      border: solid transparent;
      border-width: 13px 9px 0;
      border-top-color: var(--ui-color-bg-container);
    }
  `,

  ring: css`
    position: absolute;
    width: 100%;
    height: 100%;
    fill: none;
    stroke-width: 6px;
    transform: rotate(-90deg);
  `,

  ringTrack: css`
    stroke: var(--ui-color-bg-disabled);
  `,

  ringFill: css`
    stroke-linecap: round;
    transition: stroke-dashoffset 1s linear;
  `,

  pot: css`
    display: inline-flex;
    font-size: var(--ui-font-size-4xl);
    transform-origin: 50% 90%;
    animation: ${simmer} 0.9s ease-in-out infinite;
  `,

  standalone: css`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--ui-space-2);
    padding: var(--ui-space-7) 0;
    text-align: center;
  `,

  // 안내 한 줄 + 지난 시간 한 줄
  note: css`
    display: flex;
    flex-direction: column;
    font-size: var(--ui-font-size-sm);
    line-height: var(--ui-line-height);
    color: var(--ui-color-text-secondary);
  `,

  // 게임 화면 아래의 경험치 막대처럼: 이름, 막대, 지난 시간
  exp: css`
    display: flex;
    gap: var(--ui-space-1-5);
    align-items: center;
  `,

  expLabel: css`
    font-family: var(--ui-font-family-display);
    color: var(--ui-color-success);
  `,

  gauge: css`
    flex: 1;
    min-width: 60px;
    height: 10px;
    overflow: hidden;
    background: var(--ui-color-text);
    border: 2px solid var(--ui-color-text);
    border-radius: var(--ui-radius-full);
  `,

  gaugeFill: css`
    display: block;
    height: 100%;
    background: linear-gradient(#f3ff8a, #a9e02c 45%, #7cc11a);
    border-radius: inherit;
    transform-origin: 0 50%;
    transition: transform 1s linear;
  `,

  // 숫자 폭을 고정해 매초 바뀔 때 글자가 흔들리지 않게 한다
  elapsed: css`
    color: var(--ui-color-text);
    font-variant-numeric: tabular-nums;
  `,

  container: css`
    position: relative;
  `,

  dimmed: css`
    opacity: 0.5;
    pointer-events: none;
    user-select: none;
    transition: opacity var(--ui-motion);
  `,

  overlay: css`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  `,

  // 내용이 화면보다 길어도 보이는 곳의 세로 가운데에 머문다(내용 영역 밖으로는 나가지 않는다).
  // 안내 두 줄(회전 표시보다 높다)과 안쪽 여백을 합친 높이의 절반을 화면 가운데에서 뺀다.
  // 안내는 회전 표시 옆에 두어 높이를 줄인다(모바일 하단 메뉴와 겹치지 않게)
  floating: css`
    position: sticky;
    top: calc(
      50% - var(--ui-font-size-sm) * var(--ui-line-height) - var(--ui-space-3)
    );
    bottom: calc(
      50% - var(--ui-font-size-sm) * var(--ui-line-height) - var(--ui-space-3)
    );
    display: flex;
    align-items: center;
    gap: var(--ui-space-2);
    padding: var(--ui-space-3) var(--ui-space-4) var(--ui-space-3)
      var(--ui-space-3);
    background: var(--ui-color-bg-container);
    border-radius: var(--ui-radius-full);
    box-shadow: var(--ui-shadow-md);
  `,
};
