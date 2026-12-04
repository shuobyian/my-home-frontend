import { useEffect } from "react";

// AdSense 자동 광고의 앵커 광고가 화면 위·아래에 붙어 있으면 그 높이를 CSS 변수로 알린다.
// 앵커 광고는 Google이 <body>에 직접 붙이고 z-index가 최댓값이라 CSS로 그 아래에 둘 수 없다.
// 그래서 떠 있는 메뉴·버튼이 이 변수만큼 비켜 서서 광고에 가려지지 않게 한다(AppNav·ScrollTopButton·AppLayout 스타일).
export const ANCHOR_TOP_VAR = "--ui-ad-anchor-top";
export const ANCHOR_BOTTOM_VAR = "--ui-ad-anchor-bottom";

// 화면 끝에 붙어 있다고 볼 거리(px). 앵커가 접히는 움직임 중의 어긋남을 흡수한다
const EDGE_TOLERANCE = 2;

// 지금 화면 위·아래를 차지한 앵커 광고의 높이
export function measureAnchorAds(root: ParentNode = document) {
  let top = 0;
  let bottom = 0;
  root
    .querySelectorAll<HTMLElement>("ins[data-anchor-status]")
    .forEach((ad) => {
      if (ad.dataset.anchorStatus !== "displayed") return;
      const rect = ad.getBoundingClientRect();
      if (rect.height <= 0 || rect.width <= 0) return;
      if (rect.top <= EDGE_TOLERANCE) top = Math.max(top, rect.bottom);
      else if (rect.bottom >= window.innerHeight - EDGE_TOLERANCE)
        bottom = Math.max(bottom, window.innerHeight - rect.top);
    });
  return { top: Math.round(top), bottom: Math.round(bottom) };
}

// 앵커 광고가 나타나고, 접히고, 닫힐 때마다 다시 잰다
export function useAnchorAdOffset() {
  useEffect(() => {
    const style = document.documentElement.style;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { top, bottom } = measureAnchorAds();
        style.setProperty(ANCHOR_TOP_VAR, `${top}px`);
        style.setProperty(ANCHOR_BOTTOM_VAR, `${bottom}px`);
      });
    };

    // 앵커 광고는 <body> 바로 아래에 붙고, 상태·크기를 data-anchor-status·style 속성으로 바꾼다
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-anchor-status", "style"],
    });
    window.addEventListener("resize", update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
      style.removeProperty(ANCHOR_TOP_VAR);
      style.removeProperty(ANCHOR_BOTTOM_VAR);
    };
  }, []);
}
