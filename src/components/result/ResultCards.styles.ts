import { css, keyframes } from "@emotion/react";
import { breakpoints } from "@/ui";

const popIn = keyframes`
  from {
    transform: translateY(18px) scale(0.92);
  }
`;

// 결과 카드 그리드. 카드 폭은 300px 이상으로, 한 줄에 놓을 장 수는 화면 너비에 맞춘다(좁으면 화면 폭 한 장).
// 모든 줄을 1fr로 두어 카드 높이를 목록에서 가장 큰 카드에 맞춘다(이름 길이와 상관없이 같은 크기).
// 입력칸이 없어 카드마다 흰 바탕과 테두리로 나눈다
export const styles = {
  name: css`
    margin: 0;
    font-size: var(--ui-font-size-lg);
    line-height: var(--ui-line-height-heading);
  `,
  // 쪽을 넘기면 목록 처음으로 올린다. 위에 떠 있는 광고·메뉴(768px 이상은 위에 뜬다)에 가리지 않게 여백을 둔다
  section: css`
    scroll-margin-top: calc(var(--ui-ad-anchor-top) + var(--ui-space-4));

    @media (min-width: ${breakpoints.tablet}) {
      scroll-margin-top: calc(
        var(--ui-ad-anchor-top) + var(--ui-nav-space) + var(--ui-space-2)
      );
    }
  `,

  // 카드 목록 아래 가운데
  pagination: css`
    justify-content: center;
    margin-top: var(--ui-space-5);
  `,

  heading: css`
    display: flex;
    gap: var(--ui-space-2);
    align-items: center;
    margin-bottom: var(--ui-space-4);

    & h2 {
      margin: 0;
      font-size: var(--ui-font-size-2xl);
    }
  `,

  count: css`
    padding: var(--ui-space-0-5) var(--ui-space-3);
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-md);
    font-variant-numeric: tabular-nums;
    color: var(--ui-color-text);
    background: var(--ui-color-bg-container);
    border-radius: var(--ui-radius-full);
  `,

  grid: css`
    display: grid;
    grid-template-columns: repeat(
      auto-fill,
      minmax(min(var(--ui-card-min-width), 100%), 1fr)
    );
    grid-auto-rows: 1fr;
    gap: var(--ui-space-5);
    padding: 0;
    margin: 0;
    list-style: none;
  `,

  // 흰 테를 두른 아이템 카드. 사진은 테 안쪽에 둥글게 들어간다.
  // 마우스를 올리면 카드가 떠오르고 사진이 커진다
  card: css`
    display: flex;
    flex-direction: column;
    padding: var(--ui-space-2);
    background: var(--ui-color-bg-container);
    border: var(--ui-border-width) solid var(--ui-color-border-secondary);
    border-radius: var(--ui-radius-xl);
    box-shadow: var(--ui-shadow-sm);
    transition:
      border-color var(--ui-motion),
      box-shadow var(--ui-motion),
      transform var(--ui-duration-pop) var(--ui-ease-pop);
    animation: ${popIn} var(--ui-duration-pop) var(--ui-ease-pop) backwards;

    & > div:first-of-type img {
      transform-origin: 50% 60%;
      transition: transform var(--ui-duration-pop) var(--ui-ease-pop);
    }

    &:hover,
    &:focus-within {
      border-color: var(--ui-color-primary-line);
      box-shadow: var(--ui-shadow-md);
    }

    &:hover {
      transform: translateY(-6px);
    }

    &:hover > div:first-of-type img {
      transform: scale(1.12);
    }
  `,

  // 카드 사진 칸. 넘김 버튼·점을 사진 위에 띄우려고 기준 위치를 둔다
  photo: css`
    position: relative;
    overflow: hidden;
    border-radius: var(--ui-radius-lg);
    touch-action: pan-y;
  `,

  // 사진을 덮는 상세 열기 버튼. 버튼 모양은 지우고 사진만 보인다
  photoButton: css`
    display: block;
    width: 100%;
    padding: 0;
    cursor: pointer;
    background: none;
    border: none;
  `,

  // 바텀 시트 맨 아래 담기 버튼. 내용을 끝까지 내려야 보이지 않도록 시트 아래에 붙여 둔다
  // 시트 본문의 아래 여백까지 덮어야 뒤 내용이 비치지 않아, 그 여백만큼 아래로 내려 붙이고 안쪽을 채운다
  sheetFooter: css`
    --sheet-bottom-space: calc(var(--ui-space-5) + env(safe-area-inset-bottom));

    position: sticky;
    bottom: calc(-1 * var(--sheet-bottom-space));
    display: flex;
    padding: var(--ui-space-3) 0 var(--sheet-bottom-space);
    margin-top: var(--ui-space-3);
    margin-bottom: calc(-1 * var(--sheet-bottom-space));
    background: var(--ui-color-bg-container);
    border-top: var(--ui-border-width) solid var(--ui-color-border-secondary);

    & > button {
      flex: 1;
    }
  `,

  // 사진 좌우 가운데에 뜨는 동그란 넘김 버튼
  slideButton: css`
    position: absolute;
    top: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    font-size: var(--ui-icon-size-lg);
    color: var(--ui-color-text);
    cursor: pointer;
    background: var(--ui-color-bg-container);
    border: var(--ui-border-width) solid var(--ui-color-border-secondary);
    border-radius: var(--ui-radius-full);
    box-shadow: var(--ui-shadow-sm);
    opacity: 0.9;
    transform: translateY(-50%);
    transition: opacity var(--ui-motion);

    &:hover {
      opacity: 1;
    }

    &:focus-visible {
      outline: 2px solid var(--ui-color-primary);
      outline-offset: 2px;
    }
  `,
  slidePrev: css`
    left: var(--ui-space-2);
  `,
  slideNext: css`
    right: var(--ui-space-2);
  `,

  // 사진 아래쪽 가운데의 몇 번째인지 알려 주는 점들
  dots: css`
    position: absolute;
    bottom: var(--ui-space-2);
    left: 50%;
    display: flex;
    gap: var(--ui-space-1-5);
    padding: var(--ui-space-1) var(--ui-space-2);
    background: rgb(0 0 0 / 35%);
    border-radius: var(--ui-radius-full);
    transform: translateX(-50%);
  `,
  dot: css`
    width: 8px;
    height: 8px;
    padding: 0;
    cursor: pointer;
    background: rgb(255 255 255 / 55%);
    border: none;
    border-radius: var(--ui-radius-full);

    &[aria-current="true"] {
      background: var(--ui-color-text-inverse);
    }

    &:focus-visible {
      outline: 2px solid var(--ui-color-text-inverse);
      outline-offset: 2px;
    }
  `,

  // 사진 아래 내용. 남는 높이를 채워 버튼을 맨 아래로 보낸다
  body: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--ui-space-3);
    padding: var(--ui-space-3) var(--ui-space-2) var(--ui-space-2);
    overflow-wrap: break-word;
  `,

  // 이벤트 물품의 제작 가능 여부. 물품명·레벨 오른쪽에 작은 꼬리표로 붙는다
  craftable: css`
    display: inline-block;
    padding: 0 var(--ui-space-2);
    margin-left: var(--ui-space-2);
    font-size: var(--ui-font-size-sm);
    font-weight: 700;
    line-height: 1.6;
    color: var(--ui-color-success);
    white-space: nowrap;
    vertical-align: middle;
    background: var(--ui-color-success-bg);
    border-radius: var(--ui-radius-full);
  `,
  notCraftable: css`
    color: var(--ui-color-danger);
    background: var(--ui-color-error-bg);
  `,

  costs: css`
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--ui-space-1) var(--ui-space-3);
    align-items: center;
    padding: var(--ui-space-2) var(--ui-space-3);
    margin: 0;
    background: var(--ui-color-accent-bg);
    border-radius: var(--ui-radius);

    & > dt {
      color: var(--ui-color-text-secondary);
    }

    & > dd {
      margin: 0;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
  `,

  // 필요 금액: 금화와 숫자
  price: css`
    display: flex;
    gap: var(--ui-space-1-5);
    align-items: center;
    justify-content: flex-end;
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-xl);
    line-height: var(--ui-line-height-heading);
    color: var(--ui-color-accent-text);

    & > svg {
      flex: none;
    }
  `,

  // 카드 높이가 달라도 버튼은 카드 맨 아래에 맞춘다
  actions: css`
    display: flex;
    gap: var(--ui-space-2);
    justify-content: flex-end;
    margin-top: auto;

    & > button {
      flex: 1;
    }
  `,
};
