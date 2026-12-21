// el을 담고 스크롤되는 가장 가까운 조상(창·시트 본문 등)을 맨 위로 올린다. 없으면 아무것도 하지 않는다
export function scrollParentToTop(el: HTMLElement | null) {
  for (let node = el?.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") {
      node.scrollTop = 0;
      return;
    }
  }
}
