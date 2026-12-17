import { css, keyframes } from "@emotion/react";
import { breakpoints } from "@/ui";

const drift = keyframes`
  from {
    transform: translateX(-28px);
  }
  to {
    transform: translateX(44px);
  }
`;

const smoke = keyframes`
  from {
    opacity: 0.9;
    transform: translate(0, 4px) scale(0.5);
  }
  to {
    opacity: 0;
    transform: translate(10px, -22px) scale(1.5);
  }
`;

const sway = keyframes`
  from {
    transform: rotate(-5deg);
  }
  to {
    transform: rotate(6deg);
  }
`;

const cloud = css`
  position: absolute;
  animation: ${drift} 26s ease-in-out infinite alternate;
`;

export const styles = {
  // 화면 맨 위의 하늘과 언덕. 본문 뒤에 깔리고, 언덕 아래는 풀밭(본문 바탕색)으로 이어진다
  scenery: css`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: -1;
    height: 250px;
    overflow: hidden;
    pointer-events: none;
    background: linear-gradient(
      var(--ui-palette-sky-400),
      var(--ui-palette-sky-200) 45%,
      var(--ui-palette-sky-100) 75%
    );

    @media (min-width: ${breakpoints.tablet}) {
      height: 280px;
    }
  `,

  cloudLeft: css`
    ${cloud}
    top: 92px;
    left: -30px;
    width: 190px;
  `,

  cloudCenter: css`
    ${cloud}
    top: 84px;
    left: 47%;
    width: 130px;
    animation-duration: 34s;
    animation-direction: alternate-reverse;
  `,

  cloudRight: css`
    ${cloud}
    top: 18px;
    right: 3%;
    width: 210px;
    animation-duration: 40s;
  `,

  hills: css`
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 150px;
  `,

  // 언덕 위의 집과 나무. 본문 오른쪽 끝에 맞춰 선다
  village: css`
    position: absolute;
    right: max(0px, calc(50% - var(--ui-content-max-width) / 2));
    bottom: 60px;
    width: 190px;
    overflow: visible;

    /* 말풍선과 겹치지 않도록 1024px 이상에서만 키운다 */
    @media (min-width: ${breakpoints.tablet}) {
      right: var(--ui-space-3);
      width: 180px;
    }

    @media (min-width: ${breakpoints.desktop}) {
      right: max(
        var(--ui-space-5),
        calc(50% - var(--ui-content-max-width) / 2 + var(--ui-space-6))
      );
      width: 330px;
    }
  `,

  steps: css`
    display: none;

    @media (min-width: ${breakpoints.wide}) {
      display: inline;
    }
  `,

  // 굴뚝 연기
  smoke: css`
    transform-box: fill-box;
    transform-origin: center;
    animation: ${smoke} 3.6s ease-out infinite;
  `,

  smokeLate: css`
    animation-delay: 1.8s;
    animation-fill-mode: backwards;
  `,

  // 나무에 달린 별 열매. 꼭지를 축으로 흔들린다
  fruit: css`
    transform-box: fill-box;
    transform-origin: 50% 0;
    animation: ${sway} 2.4s ease-in-out infinite alternate;
  `,

  fruitLate: css`
    animation-delay: -1.3s;
  `,
};
