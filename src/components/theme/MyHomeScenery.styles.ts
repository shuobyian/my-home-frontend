import { css, keyframes } from "@emotion/react";
import { breakpoints } from "@/ui";

const float = keyframes`
  from {
    transform: translate(-10px, 5px) rotate(-2deg);
  }
  to {
    transform: translate(14px, -7px) rotate(2deg);
  }
`;

const smoke = keyframes`
  from {
    opacity: 0.9;
    transform: translate(0, 4px) scale(0.5);
  }
  to {
    opacity: 0;
    transform: translate(10px, -26px) scale(1.6);
  }
`;

const twinkle = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.15;
  }
`;

// 지붕(기와 42px + 처마 14px)의 아랫변. 헤더 아래 여백(--ui-header-gap)이 이 지붕 자리를 비워 둔다
const ROOF_HEIGHT = 56;
const EAVES_COMPACT = 212;
const EAVES = 262;

const atEaves = (offset: number) => css`
  top: ${EAVES_COMPACT + offset}px;

  @media (min-width: ${breakpoints.tablet}) {
    top: ${EAVES + offset}px;
  }
`;

export const styles = {
  scenery: css`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: -1;
    height: ${EAVES_COMPACT + 60}px;
    overflow: hidden;
    pointer-events: none;

    @media (min-width: ${breakpoints.tablet}) {
      height: ${EAVES + 60}px;
    }
  `,

  // 위는 맑은 하늘, 숲 쪽은 햇살이 번진다
  sky: css`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: ${EAVES_COMPACT - ROOF_HEIGHT + 4}px;
    overflow: hidden;
    background: linear-gradient(#b5dcec, #d8ecec 45%, #fdf3cf 92%);

    @media (min-width: ${breakpoints.tablet}) {
      height: ${EAVES - ROOF_HEIGHT + 4}px;
    }
  `,

  forest: css`
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 130px;
  `,

  // 다락방 왼쪽 하늘. 말풍선과 다락방 사이에 자리가 있는 화면에서만 보인다
  balloon: css`
    position: absolute;
    top: 84px;
    right: max(290px, calc(50% - var(--ui-content-max-width) / 2 + 320px));
    display: none;
    width: 62px;
    animation: ${float} 7s ease-in-out infinite alternate;

    @media (min-width: ${breakpoints.wide}) {
      display: block;
    }
  `,

  sparkles: css`
    position: absolute;
    top: 78px;
    left: 47%;
    width: 120px;
  `,

  twinkle: css`
    animation: ${twinkle} 2.8s ease-in-out infinite;
  `,

  twinkleLate: css`
    animation-delay: -1.4s;
  `,

  // 본문 오른쪽 끝에 맞춰 지붕 위로 솟는다. 768px 근처에서는 말풍선에 가리지 않게 화면 밖으로 조금 민다(나무가 잘린다)
  attic: css`
    ${atEaves(-ROOF_HEIGHT - 96)}
    position: absolute;
    right: 0;
    width: 180px;
    height: 108px;

    @media (min-width: ${breakpoints.tablet}) {
      top: ${EAVES - ROOF_HEIGHT - 134}px;
      right: max(
        var(--ui-space-4),
        calc(50% - var(--ui-content-max-width) / 2 + var(--ui-space-6))
      );
      width: 240px;
      height: 144px;
    }

    @media (min-width: ${breakpoints.tablet}) and (max-width: 899px) {
      right: -84px;
    }
  `,

  smoke: css`
    transform-box: fill-box;
    transform-origin: center;
    animation: ${smoke} 3.6s ease-out infinite;
  `,

  smokeLate: css`
    animation-delay: 1.8s;
    animation-fill-mode: backwards;
  `,

  roof: css`
    ${atEaves(-ROOF_HEIGHT)}
    position: absolute;
    left: 0;
    width: 100%;
    height: 62px;
  `,

  garland: css`
    ${atEaves(4)}
    position: absolute;
    left: 0;
    width: 100%;
    height: 44px;
  `,
};
