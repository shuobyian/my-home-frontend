import { css, keyframes } from "@emotion/react";
import { breakpoints } from "@/ui";

// 768px 미만. 접을 수 있는 안내는 이 폭에서만 접는다
const narrow = `@media (max-width: ${parseInt(breakpoints.tablet) - 1}px)`;

// NPC가 말을 걸듯 가끔 폴짝 뛴다
const hop = keyframes`
  0%, 78%, 100% {
    transform: translateY(0) scale(1);
  }
  82% {
    transform: translateY(0) scale(1.06, 0.92);
  }
  89% {
    transform: translateY(-9px) scale(0.97, 1.04);
  }
  96% {
    transform: translateY(0) scale(1.05, 0.94);
  }
`;

const NAME_OUTLINE = [
  "2px 0",
  "-2px 0",
  "0 2px",
  "0 -2px",
  "1.5px 1.5px",
  "-1.5px 1.5px",
  "1.5px -1.5px",
  "-1.5px -1.5px",
]
  .map((offset) => `${offset} 0 var(--ui-color-logo-line)`)
  .join(", ");

export const styles = {
  // 동물 NPC가 말하는 게임 대화창. 첫 줄은 머리(아이콘·제목, 768px 이상은 오른쪽에 버튼까지), 그 아래로 내용이 온다.
  // 한글이 낱말 중간에서 끊기지 않도록 띄어쓰기에서 줄을 바꾼다
  guide: css`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--ui-space-4) var(--ui-space-3);
    align-items: start;
    padding: var(--ui-space-4);
    word-break: keep-all;
    overflow-wrap: anywhere;
    background: var(--ui-color-bg-container);
    border: 3px solid var(--ui-color-frame);
    border-radius: var(--ui-radius-xl);
    box-shadow: var(--ui-shadow-md);

    @media (min-width: ${breakpoints.tablet}) {
      grid-template-columns: minmax(0, 1fr) auto;
      padding: var(--ui-space-5);
    }
  `,

  // 아이콘·제목(·접기 버튼) 줄. 접기 버튼의 누르는 영역을 이 줄 전체로 넓히는 기준이다
  header: css`
    position: relative;
    display: flex;
    gap: var(--ui-space-3);
    align-items: center;
    min-width: 0;
  `,

  // 접기 버튼은 768px 미만에서만 보인다. 누르는 영역은 카드 위 여백까지 머리 줄 전체다
  toggle: css`
    display: none;

    ${narrow} {
      display: inline-flex;
      flex: none;
      margin-left: auto;
      align-items: center;
      justify-content: center;
      width: var(--ui-space-6);
      height: var(--ui-space-6);
      padding: 0;
      font-size: var(--ui-icon-size-sm);
      color: var(--ui-color-primary);
      cursor: pointer;
      background: var(--ui-color-primary-bg);
      border: 0;
      border-radius: 50%;

      &::after {
        position: absolute;
        top: calc(var(--ui-space-4) * -1);
        right: calc(var(--ui-space-4) * -1);
        bottom: calc(var(--ui-space-2) * -1);
        left: calc(var(--ui-space-4) * -1);
        content: "";
        border-radius: var(--ui-radius-lg) var(--ui-radius-lg) 0 0;
      }
    }
  `,

  // 접힘: 아래(펼치기), 펼침: 위(접기)
  chevron: css`
    display: inline-flex;
    transition: transform var(--ui-motion);
    transform: rotate(90deg);
  `,
  chevronOpen: css`
    transform: rotate(-90deg);
  `,

  bodyCollapsed: css`
    ${narrow} {
      display: none;
    }
  `,

  // 768px 미만은 order로 내용 뒤(카드 맨 아래)에 놓는다
  action: css`
    grid-column: 1 / -1;
    order: 1;
    justify-self: end;

    @media (min-width: ${breakpoints.tablet}) {
      grid-column: auto;
      order: 0;
    }
  `,

  body: css`
    display: flex;
    grid-column: 1 / -1;
    flex-direction: column;
    gap: var(--ui-space-3);
  `,

  // NPC 초상화와 그 아래 이름표
  npc: css`
    position: relative;
    display: flex;
    flex: none;
    justify-content: center;
    padding-bottom: 10px;
  `,

  // 물품 아이콘(동그랗게 자른 그림)에 노란 테를 두른다
  portrait: css`
    width: var(--ui-space-8);
    height: var(--ui-space-8);
    background: var(--ui-color-text);
    border: 3px solid var(--ui-color-accent);
    border-radius: 50%;
    animation: ${hop} 4.5s var(--ui-ease) infinite;

    @media (min-width: ${breakpoints.tablet}) {
      width: var(--ui-space-9);
      height: var(--ui-space-9);
      border-width: 4px;
    }
  `,

  // NPC 발밑의 이름. 메이플스토리는 검은 이름표, 놀러와 마이홈은 바탕 없이 테를 두른 글자다
  npcName: css`
    position: absolute;
    bottom: 0;
    font-family: var(--ui-font-family-display);
    font-size: var(--ui-font-size-sm);
    line-height: 18px;
    white-space: nowrap;
  `,
  npcNameTag: css`
    padding: 0 var(--ui-space-1-5);
    color: var(--ui-color-accent);
    background: rgba(28, 18, 42, 0.86);
    border-radius: 5px;
  `,
  npcNameOutlined: css`
    font-size: var(--ui-font-size);
    color: var(--ui-color-logo);
    text-shadow: ${NAME_OUTLINE};
  `,

  title: css`
    min-width: 0;
    margin: 0;
    font-size: var(--ui-font-size-lg);

    @media (min-width: ${breakpoints.tablet}) {
      font-size: var(--ui-font-size-xl);
    }
  `,

  // 글이 번호 오른쪽에서 줄바꿈되도록 왼쪽 공간을 비운다
  steps: css`
    display: grid;
    grid-template-columns: repeat(
      auto-fit,
      minmax(min(100%, var(--ui-card-min-width)), 1fr)
    );
    gap: var(--ui-space-3) var(--ui-space-5);
    margin: 0;
    padding: 0;
    list-style: none;
    counter-reset: step;

    & > li {
      position: relative;
      padding-left: var(--ui-space-6);
      counter-increment: step;
    }

    & > li::before {
      position: absolute;
      top: -1px;
      left: 0;
      width: var(--ui-space-5);
      height: var(--ui-space-5);
      font-family: var(--ui-font-family-display);
      font-size: var(--ui-font-size);
      line-height: var(--ui-space-5);
      color: var(--ui-color-accent-text);
      text-align: center;
      content: counter(step);
      background: var(--ui-color-accent);
      border-radius: var(--ui-radius-sm);
    }
  `,
};
